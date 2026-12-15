//! The wgpu device: offscreen colour+depth targets with MSAA, the shaded mesh and edge line
//! pipelines, per-part vertex buffers and the blocking readback into a BGRA frame.
//!
//! One device, no window: `Instance` without a surface (NATIVE-VIEWER.md section 0). The frame
//! comes back as bytes on the CPU thread; the app shows it through gpui's `paint_image`.

use crate::model::Model;
use crate::{Frame, RenderRequest};
use bytemuck::{Pod, Zeroable};
use wgpu::util::DeviceExt as _;

/// The per-frame uniforms (group 0). Column-major mat4, Pod so it writes straight into the buffer.
#[repr(C)]
#[derive(Copy, Clone, Pod, Zeroable)]
struct GlobalUniforms {
    view_proj: [[f32; 4]; 4],
    camera_pos: [f32; 4],
    light_dir: [f32; 4],
    clip_plane: [f32; 4],
    params: [f32; 4],
    /// x: viewport aspect (the background gradient), y: 1 dark / 0 light (Phase 1).
    bg: [f32; 4],
}

/// The per-part uniforms (group 1): the explode offset and the part colour.
#[repr(C)]
#[derive(Copy, Clone, Pod, Zeroable)]
struct PartUniforms {
    offset: [f32; 4],
    color: [f32; 4],
    /// The part's rotation as a quaternion (x, y, z, w): an animation pose. The identity when it does not move.
    rot: [f32; 4],
}

const ROT_ID: [f32; 4] = [0.0, 0.0, 0.0, 1.0];

/// GPU-side buffers of one part, created on the first render after a load.
struct PartGpu {
    pos: wgpu::Buffer,
    nrm: wgpu::Buffer,
    idx: Option<wgpu::Buffer>,
    idx_count: u32,
    line: Option<wgpu::Buffer>,
    line_count: u32,
    uniform: wgpu::Buffer,
    bind: wgpu::BindGroup,
    /// A second uniform for the edge pass: lines draw in the edge colour, not the part's.
    line_uniform: wgpu::Buffer,
    line_bind: wgpu::BindGroup,
    /// The uniform of the part's section cap plate (its colour, drawn unlit).
    cap_uniform: wgpu::Buffer,
    cap_bind: wgpu::BindGroup,
    /// The last values written into the uniforms; a frame that changes nothing uploads nothing.
    last_offset: [f32; 4],
    last_color: [f32; 4],
    last_line: [f32; 4],
    last_rot: [f32; 4],
}

/// The render targets of the current size (recreated only on a size change).
/// `msaa` and `depth` are only kept alive here; the draws use their views.
#[allow(dead_code)]
struct Targets {
    width: u32,
    height: u32,
    msaa: wgpu::Texture,
    msaa_view: wgpu::TextureView,
    resolve: wgpu::Texture,
    resolve_view: wgpu::TextureView,
    depth: wgpu::Texture,
    depth_view: wgpu::TextureView,
}

/// GPU-side buffers of the axes (Phase 1): three line segments from the origin, one colour
/// each, always on top (no depth test), like `viewer.ts::buildAxes`.
struct AxesGpu {
    pos: wgpu::Buffer,
    /// Kept only so the colour buffers stay alive; the bind groups read them (never read back).
    #[allow(dead_code)]
    uniforms: [wgpu::Buffer; 3],
    binds: [wgpu::BindGroup; 3],
    /// The model radius the length was computed from; a change rebuilds the geometry.
    radius: f32,
}

pub struct Gpu {
    device: wgpu::Device,
    queue: wgpu::Queue,
    pub adapter_name: String,
    shaded: wgpu::RenderPipeline,
    ghost: wgpu::RenderPipeline,
    highlight: wgpu::RenderPipeline,
    cap_inc: wgpu::RenderPipeline,
    cap_dec: wgpu::RenderPipeline,
    cap_plate: wgpu::RenderPipeline,
    /// One buffer, uniform and bind group per line set of a frame (grown when a set gets bigger).
    line_slots: Vec<LineSlot>,
    /// The rotation of every part for the frame being drawn (an animation pose), identity when empty.
    rots: Vec<[f32; 4]>,
    /// The parts carry baked colours (a result), shader mode 4.
    baked: bool,
    /// The quad on the section plane (position and normal buffers), made on first use.
    plate: Option<(wgpu::Buffer, wgpu::Buffer)>,
    /// One uniform + bind group per overlay of a frame (a write_buffer after the first draw would win over all of them).
    overlay_slots: Vec<(wgpu::Buffer, wgpu::BindGroup)>,
    wire: wgpu::RenderPipeline,
    lines: wgpu::RenderPipeline,
    bg: wgpu::RenderPipeline,
    axes: wgpu::RenderPipeline,
    global_buf: wgpu::Buffer,
    global_bind: wgpu::BindGroup,
    part_layout: wgpu::BindGroupLayout,
    parts: Vec<PartGpu>,
    axes_gpu: Option<AxesGpu>,
    /// True until the part buffers match the loaded model (a load marks them dirty).
    dirty: bool,
    targets: Option<Targets>,
    /// Two readback slots; the copy of frame N runs on the GPU while frame N+1 encodes.
    readback: Vec<Option<(wgpu::Buffer, u32, u32)>>,
    /// The slot whose async map is in flight (the frame just kicked), with its channel.
    pending: Option<(
        usize,
        u32,
        u32,
        std::sync::mpsc::Receiver<Result<(), wgpu::BufferAsyncError>>,
    )>,
    /// The frame kicked by the previous render, ready to be taken while this one encodes.
    ready: Option<(
        usize,
        u32,
        u32,
        std::sync::mpsc::Receiver<Result<(), wgpu::BufferAsyncError>>,
    )>,
    /// Where the time of the last `render` went; the app logs and benches it.
    pub last_timings: crate::Timings,
    /// Show the frame of the previous render (back to back rendering, the bench) instead of the one just drawn.
    pub pipelined: bool,
}

/// Depth and stencil in one: the section cap counts in the stencil.
const DEPTH_FORMAT: wgpu::TextureFormat = wgpu::TextureFormat::Depth24PlusStencil8;
const MSAA_SAMPLES: u32 = 4;
const ROW_ALIGN: u64 = wgpu::COPY_BYTES_PER_ROW_ALIGNMENT as u64;

/// The edge line colour: the GLB "edge" material, linear 0.05 (mesher.py).
const EDGE_COLOR: [f32; 4] = [0.05, 0.05, 0.05, 1.0];

/// The position attribute layout (location 0).
/// The edge segments: one instance per segment, its two end points read from the LINES buffer (stride of two vertices).
fn segment_layout() -> wgpu::VertexBufferLayout<'static> {
    wgpu::VertexBufferLayout {
        array_stride: 24,
        step_mode: wgpu::VertexStepMode::Instance,
        attributes: &[
            wgpu::VertexAttribute {
                shader_location: 0,
                format: wgpu::VertexFormat::Float32x3,
                offset: 0,
            },
            wgpu::VertexAttribute {
                shader_location: 1,
                format: wgpu::VertexFormat::Float32x3,
                offset: 12,
            },
        ],
    }
}

/// How wide the feature edges are drawn, in physical pixels (the page's are about this wide).
const EDGE_WIDTH_PX: f32 = 1.6;

fn pos_layout() -> wgpu::VertexBufferLayout<'static> {
    wgpu::VertexBufferLayout {
        array_stride: 12,
        step_mode: wgpu::VertexStepMode::Vertex,
        attributes: &[wgpu::VertexAttribute {
            shader_location: 0,
            format: wgpu::VertexFormat::Float32x3,
            offset: 0,
        }],
    }
}

/// The normal attribute layout (location 1), for the mesh pipelines.
fn nrm_layout() -> wgpu::VertexBufferLayout<'static> {
    wgpu::VertexBufferLayout {
        array_stride: 12,
        step_mode: wgpu::VertexStepMode::Vertex,
        attributes: &[wgpu::VertexAttribute {
            shader_location: 1,
            format: wgpu::VertexFormat::Float32x3,
            offset: 0,
        }],
    }
}

/// Block a wgpu future on the calling thread (the app has no async runtime). Used for the
/// one-time adapter and device requests; the per-frame readback blocks on `get_mapped_range`.
fn poll_one<T>(fut: impl std::future::Future<Output = T>) -> T {
    use std::sync::Arc;
    use std::sync::atomic::{AtomicBool, Ordering};
    use std::task::{Context, Poll, Wake, Waker};

    struct Notify(Arc<AtomicBool>);
    impl Wake for Notify {
        fn wake(self: Arc<Self>) {
            self.0.store(true, Ordering::Relaxed);
        }
    }

    let flag = Arc::new(AtomicBool::new(false));
    let waker = Waker::from(Arc::new(Notify(flag.clone())));
    let mut fut = Box::pin(fut);
    let mut cx = Context::from_waker(&waker);
    loop {
        if let Poll::Ready(v) = fut.as_mut().poll(&mut cx) {
            return v;
        }
        std::thread::yield_now();
    }
}

/// The background colours (the webview paints them in CSS; the native viewer clears to them).
/// sRGB fractions of 1.0 like the style tokens; tuned against the webview screenshots in Phase 1.
fn background(dark: bool) -> [f32; 4] {
    if dark {
        [0.086, 0.102, 0.125, 1.0]
    } else {
        [0.886, 0.898, 0.914, 1.0]
    }
}

/// The GPU side of one `LineSet`.
struct LineSlot {
    buf: wgpu::Buffer,
    cap: u64,
    uniform: wgpu::Buffer,
    bind: wgpu::BindGroup,
}

/// What differs between pipelines that share a shader: culling, the colour mask and the stencil.
struct Var {
    cull: Option<wgpu::Face>,
    mask: wgpu::ColorWrites,
    stencil: wgpu::StencilState,
}

impl Default for Var {
    fn default() -> Self {
        Self {
            cull: None,
            mask: wgpu::ColorWrites::ALL,
            stencil: wgpu::StencilState::default(),
        }
    }
}

impl Gpu {
    /// The offscreen device: the best adapter of the machine, whatever it is (the app logs it).
    pub fn headless() -> Result<Self, String> {
        let instance = wgpu::Instance::new(&wgpu::InstanceDescriptor::default());
        let adapter = poll_one(instance.request_adapter(&wgpu::RequestAdapterOptions {
            power_preference: wgpu::PowerPreference::HighPerformance,
            ..Default::default()
        }))
        .map_err(|e| format!("adapter: {e:?}"))?;
        let (device, queue) = poll_one(adapter.request_device(&wgpu::DeviceDescriptor {
            label: Some("viewer-rs device"),
            ..Default::default()
        }))
        .map_err(|e| format!("device: {e:?}"))?;
        let adapter_name = adapter.get_info().name;

        let shader_mesh = device.create_shader_module(wgpu::ShaderModuleDescriptor {
            label: Some("mesh"),
            source: wgpu::ShaderSource::Wgsl(include_str!("../shaders/mesh.wgsl").into()),
        });
        let shader_lines = device.create_shader_module(wgpu::ShaderModuleDescriptor {
            label: Some("lines"),
            source: wgpu::ShaderSource::Wgsl(include_str!("../shaders/lines.wgsl").into()),
        });

        let shader_bg = device.create_shader_module(wgpu::ShaderModuleDescriptor {
            label: Some("bg"),
            source: wgpu::ShaderSource::Wgsl(include_str!("../shaders/bg.wgsl").into()),
        });
        let shader_axes = device.create_shader_module(wgpu::ShaderModuleDescriptor {
            label: Some("axes"),
            source: wgpu::ShaderSource::Wgsl(include_str!("../shaders/axes.wgsl").into()),
        });

        let uniform_entry = |binding: u32| wgpu::BindGroupLayoutEntry {
            binding,
            visibility: wgpu::ShaderStages::VERTEX_FRAGMENT,
            ty: wgpu::BindingType::Buffer {
                ty: wgpu::BufferBindingType::Uniform,
                has_dynamic_offset: false,
                min_binding_size: None,
            },
            count: None,
        };
        let global_layout = device.create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor {
            label: Some("global layout"),
            entries: &[uniform_entry(0)],
        });
        let part_layout = device.create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor {
            label: Some("part layout"),
            entries: &[uniform_entry(0)],
        });

        let global_buf = device.create_buffer(&wgpu::BufferDescriptor {
            label: Some("global uniforms"),
            size: std::mem::size_of::<GlobalUniforms>() as u64,
            usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST,
            mapped_at_creation: false,
        });
        let global_bind = device.create_bind_group(&wgpu::BindGroupDescriptor {
            label: Some("global bind"),
            layout: &global_layout,
            entries: &[wgpu::BindGroupEntry {
                binding: 0,
                resource: global_buf.as_entire_binding(),
            }],
        });

        // One render pipeline per (shader, topology, blend, depth write) the draws need.
        let make_v = |module: &wgpu::ShaderModule,
                      layout: &wgpu::BindGroupLayout,
                      buffers: &[wgpu::VertexBufferLayout<'static>],
                      topology: wgpu::PrimitiveTopology,
                      blend: bool,
                      depth_write: bool,
                      always_on_top: bool,
                      name: &str,
                      var: &Var| {
            let pipeline_layout = device.create_pipeline_layout(&wgpu::PipelineLayoutDescriptor {
                label: Some(name),
                bind_group_layouts: &[layout, &part_layout],
                push_constant_ranges: &[],
            });
            device.create_render_pipeline(&wgpu::RenderPipelineDescriptor {
                label: Some(name),
                layout: Some(&pipeline_layout),
                vertex: wgpu::VertexState {
                    module,
                    entry_point: Some("vs"),
                    compilation_options: Default::default(),
                    buffers,
                },
                fragment: Some(wgpu::FragmentState {
                    module,
                    entry_point: Some("fs"),
                    compilation_options: Default::default(),
                    targets: &[Some(wgpu::ColorTargetState {
                        format: wgpu::TextureFormat::Bgra8UnormSrgb,
                        blend: if blend {
                            Some(wgpu::BlendState::ALPHA_BLENDING)
                        } else {
                            None
                        },
                        write_mask: var.mask,
                    })],
                }),
                // CAD parts are doubleSided in the GLB (mesher.py), so nothing is culled.
                primitive: wgpu::PrimitiveState {
                    topology,
                    cull_mode: var.cull,
                    ..Default::default()
                },
                depth_stencil: Some(wgpu::DepthStencilState {
                    format: DEPTH_FORMAT,
                    depth_write_enabled: depth_write,
                    depth_compare: if always_on_top {
                        wgpu::CompareFunction::Always
                    } else {
                        wgpu::CompareFunction::Less
                    },
                    stencil: var.stencil.clone(),
                    // the picked face's overlay lies on the face itself: pull it a little towards the eye
                    bias: if name == "highlight" {
                        wgpu::DepthBiasState {
                            constant: -2,
                            slope_scale: -2.0,
                            clamp: 0.0,
                        }
                    } else {
                        wgpu::DepthBiasState::default()
                    },
                }),
                multisample: wgpu::MultisampleState {
                    count: MSAA_SAMPLES,
                    mask: !0,
                    ..Default::default()
                },
                multiview: None,
                cache: None,
            })
        };
        let make = |module: &wgpu::ShaderModule,
                    layout: &wgpu::BindGroupLayout,
                    buffers: &[wgpu::VertexBufferLayout<'static>],
                    topology: wgpu::PrimitiveTopology,
                    blend: bool,
                    depth_write: bool,
                    always_on_top: bool,
                    name: &str| {
            make_v(
                module,
                layout,
                buffers,
                topology,
                blend,
                depth_write,
                always_on_top,
                name,
                &Var::default(),
            )
        };

        let shaded = make(
            &shader_mesh,
            &global_layout,
            &[pos_layout(), nrm_layout()],
            wgpu::PrimitiveTopology::TriangleList,
            false,
            true,
            false,
            "shaded",
        );
        let ghost = make(
            &shader_mesh,
            &global_layout,
            &[pos_layout(), nrm_layout()],
            wgpu::PrimitiveTopology::TriangleList,
            true,
            false,
            false,
            "ghost",
        );
        let highlight = make(
            &shader_mesh,
            &global_layout,
            &[pos_layout(), nrm_layout()],
            wgpu::PrimitiveTopology::TriangleList,
            true,
            false,
            false,
            "highlight",
        );
        // The section cap (stencil): back faces count up, front faces count down, the plate is drawn where the
        // count is not zero and clears it again for the next part.
        let counting = |op: wgpu::StencilOperation, cull: wgpu::Face| Var {
            cull: Some(cull),
            mask: wgpu::ColorWrites::empty(),
            stencil: wgpu::StencilState {
                front: wgpu::StencilFaceState {
                    compare: wgpu::CompareFunction::Always,
                    fail_op: wgpu::StencilOperation::Keep,
                    depth_fail_op: wgpu::StencilOperation::Keep,
                    pass_op: op,
                },
                back: wgpu::StencilFaceState {
                    compare: wgpu::CompareFunction::Always,
                    fail_op: wgpu::StencilOperation::Keep,
                    depth_fail_op: wgpu::StencilOperation::Keep,
                    pass_op: op,
                },
                read_mask: 0xff,
                write_mask: 0xff,
            },
        };
        let cap_inc = make_v(
            &shader_mesh,
            &global_layout,
            &[pos_layout(), nrm_layout()],
            wgpu::PrimitiveTopology::TriangleList,
            false,
            false,
            true,
            "cap inc",
            &counting(wgpu::StencilOperation::IncrementWrap, wgpu::Face::Front),
        );
        let cap_dec = make_v(
            &shader_mesh,
            &global_layout,
            &[pos_layout(), nrm_layout()],
            wgpu::PrimitiveTopology::TriangleList,
            false,
            false,
            true,
            "cap dec",
            &counting(wgpu::StencilOperation::DecrementWrap, wgpu::Face::Back),
        );
        let plate_face = wgpu::StencilFaceState {
            compare: wgpu::CompareFunction::NotEqual,
            fail_op: wgpu::StencilOperation::Keep,
            depth_fail_op: wgpu::StencilOperation::Zero,
            pass_op: wgpu::StencilOperation::Zero,
        };
        let cap_plate = make_v(
            &shader_mesh,
            &global_layout,
            &[pos_layout(), nrm_layout()],
            wgpu::PrimitiveTopology::TriangleList,
            false,
            true,
            false,
            "cap plate",
            &Var {
                stencil: wgpu::StencilState {
                    front: plate_face,
                    back: plate_face,
                    read_mask: 0xff,
                    write_mask: 0xff,
                },
                ..Var::default()
            },
        );
        let wire = make(
            &shader_mesh,
            &global_layout,
            &[pos_layout(), nrm_layout()],
            wgpu::PrimitiveTopology::LineList,
            false,
            true,
            false,
            "wire",
        );
        let lines = make(
            &shader_lines,
            &global_layout,
            &[segment_layout()],
            wgpu::PrimitiveTopology::TriangleList,
            false,
            true,
            false,
            "lines",
        );

        // The background gradient: one full-screen triangle, no depth, drawn before the model.
        let bg_pipeline_layout = device.create_pipeline_layout(&wgpu::PipelineLayoutDescriptor {
            label: Some("bg"),
            bind_group_layouts: &[&global_layout],
            push_constant_ranges: &[],
        });
        let bg = device.create_render_pipeline(&wgpu::RenderPipelineDescriptor {
            label: Some("bg"),
            layout: Some(&bg_pipeline_layout),
            vertex: wgpu::VertexState {
                module: &shader_bg,
                entry_point: Some("vs"),
                compilation_options: Default::default(),
                buffers: &[],
            },
            fragment: Some(wgpu::FragmentState {
                module: &shader_bg,
                entry_point: Some("fs"),
                compilation_options: Default::default(),
                targets: &[Some(wgpu::ColorTargetState {
                    format: wgpu::TextureFormat::Bgra8UnormSrgb,
                    blend: None,
                    write_mask: wgpu::ColorWrites::ALL,
                })],
            }),
            primitive: wgpu::PrimitiveState {
                topology: wgpu::PrimitiveTopology::TriangleList,
                cull_mode: None,
                ..Default::default()
            },
            depth_stencil: Some(wgpu::DepthStencilState {
                format: DEPTH_FORMAT,
                depth_write_enabled: false,
                depth_compare: wgpu::CompareFunction::Always,
                stencil: wgpu::StencilState::default(),
                bias: wgpu::DepthBiasState::default(),
            }),
            multisample: wgpu::MultisampleState {
                count: MSAA_SAMPLES,
                mask: !0,
                ..Default::default()
            },
            multiview: None,
            cache: None,
        });

        // The axes: lines like the feature edges but without the depth test (always on top) and
        // without the section clip, one draw per axis colour.
        let axes = make(
            &shader_axes,
            &global_layout,
            &[pos_layout()],
            wgpu::PrimitiveTopology::LineList,
            false,
            false,
            true,
            "axes",
        );

        Ok(Self {
            device,
            queue,
            adapter_name,
            shaded,
            ghost,
            highlight,
            cap_inc,
            cap_dec,
            cap_plate,
            plate: None,
            line_slots: Vec::new(),
            rots: Vec::new(),
            baked: false,
            overlay_slots: Vec::new(),
            wire,
            lines,
            bg,
            axes,
            global_buf,
            global_bind,
            part_layout,
            parts: Vec::new(),
            axes_gpu: None,
            dirty: true,
            targets: None,
            readback: vec![None, None],
            pending: None,
            ready: None,
            last_timings: Default::default(),
            pipelined: false,
        })
    }
}

/// The GPU side of the model: buffers per part, created when the part count changes.
impl Gpu {
    /// Call after loading a new model: the next render uploads the part buffers again.
    pub fn mark_dirty(&mut self) {
        self.dirty = true;
        self.parts.clear();
        self.axes_gpu = None;
    }

    /// The axis length of the webview (`viewer.ts::buildAxes`): 30 % of the model radius,
    /// rounded up to 1, 2 or 5 × 10ⁿ mm (at least 75 % of the raw length).
    fn axis_len(radius: f32) -> f32 {
        let raw = (radius * 0.3).max(1.0);
        let pow = 10f32.powf(raw.log10().floor());
        [1.0f32, 2.0, 5.0, 10.0]
            .iter()
            .map(|f| f * pow)
            .find(|v| *v >= raw * 0.75)
            .unwrap_or(raw)
    }

    /// sRGB byte to linear, like the GLB colours (the target format is sRGB, the shader writes linear).
    fn srgb_to_linear(c: u8) -> f32 {
        let c = c as f32 / 255.0;
        if c <= 0.04045 {
            c / 12.92
        } else {
            ((c + 0.055) / 1.055).powf(2.4)
        }
    }

    /// Build (or rebuild) the axes geometry for a model radius: X, Y, Z segments from the
    /// origin, one bind group per axis colour (0xe5534b, 0x57ab5a, 0x539bf5 — viewer.ts).
    fn ensure_axes(&mut self, radius: f32) {
        if let Some(a) = &self.axes_gpu {
            if (a.radius - radius).abs() < 1e-3 {
                return;
            }
        }
        let len = Self::axis_len(radius);
        let verts: Vec<[f32; 3]> = vec![
            [0.0, 0.0, 0.0],
            [len, 0.0, 0.0],
            [0.0, 0.0, 0.0],
            [0.0, len, 0.0],
            [0.0, 0.0, 0.0],
            [0.0, 0.0, len],
        ];
        let pos = self
            .device
            .create_buffer_init(&wgpu::util::BufferInitDescriptor {
                label: Some("axes pos"),
                contents: bytemuck::cast_slice(&verts),
                usage: wgpu::BufferUsages::VERTEX,
            });
        let colours = [(0xe5u8, 0x53, 0x4b), (0x57, 0xab, 0x5a), (0x53, 0x9b, 0xf5)];
        let uniforms = [(); 3].map(|_| {
            self.device.create_buffer(&wgpu::BufferDescriptor {
                label: Some("axes uniform"),
                size: std::mem::size_of::<PartUniforms>() as u64,
                usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST,
                mapped_at_creation: false,
            })
        });
        let mut binds: [wgpu::BindGroup; 3] = [(); 3].map(|_| {
            self.device.create_bind_group(&wgpu::BindGroupDescriptor {
                label: Some("axes bind"),
                layout: &self.part_layout,
                entries: &[wgpu::BindGroupEntry {
                    binding: 0,
                    resource: uniforms[0].as_entire_binding(),
                }],
            })
        });
        // Fill each axis: its colour (sRGB to linear) and its own bind group.
        for i in 0..3 {
            let (r, g, b) = colours[i];
            let color = PartUniforms {
                offset: [0.0; 4],
                color: [
                    Self::srgb_to_linear(r),
                    Self::srgb_to_linear(g),
                    Self::srgb_to_linear(b),
                    1.0,
                ],
                rot: ROT_ID,
            };
            self.queue
                .write_buffer(&uniforms[i], 0, bytemuck::bytes_of(&color));
            binds[i] = self.device.create_bind_group(&wgpu::BindGroupDescriptor {
                label: Some("axes bind"),
                layout: &self.part_layout,
                entries: &[wgpu::BindGroupEntry {
                    binding: 0,
                    resource: uniforms[i].as_entire_binding(),
                }],
            });
        }
        self.axes_gpu = Some(AxesGpu {
            pos,
            uniforms,
            binds,
            radius,
        });
    }

    fn ensure_parts(&mut self, model: &Model) {
        if !self.dirty && self.parts.len() == model.parts.len() {
            return;
        }
        self.dirty = false;
        self.parts.clear();
        for part in &model.parts {
            let mk = |data: &[[f32; 3]], name: String| {
                let buf = self
                    .device
                    .create_buffer_init(&wgpu::util::BufferInitDescriptor {
                        label: Some(&name),
                        contents: bytemuck::cast_slice(data),
                        usage: wgpu::BufferUsages::VERTEX,
                    });
                buf
            };
            let pos = mk(&part.mesh.positions, format!("{} pos", part.id));
            let nrm = mk(&part.mesh.normals, format!("{} nrm", part.id));
            let idx = if part.mesh.indices.is_empty() {
                None
            } else {
                Some(
                    self.device
                        .create_buffer_init(&wgpu::util::BufferInitDescriptor {
                            label: Some(&format!("{} idx", part.id)),
                            contents: bytemuck::cast_slice(&part.mesh.indices),
                            usage: wgpu::BufferUsages::INDEX,
                        }),
                )
            };
            let line = if part.mesh.lines.is_empty() {
                None
            } else {
                Some(mk(&part.mesh.lines, format!("{} line", part.id)))
            };
            let mk_uniform = |name: String| {
                self.device.create_buffer(&wgpu::BufferDescriptor {
                    label: Some(&name),
                    size: std::mem::size_of::<PartUniforms>() as u64,
                    usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST,
                    mapped_at_creation: false,
                })
            };
            let uniform = mk_uniform(format!("{} uniforms", part.id));
            let line_uniform = mk_uniform(format!("{} line uniforms", part.id));
            let cap_uniform = mk_uniform(format!("{} cap uniforms", part.id));
            let bind_for = |buf: &wgpu::Buffer| {
                self.device.create_bind_group(&wgpu::BindGroupDescriptor {
                    label: Some("part bind"),
                    layout: &self.part_layout,
                    entries: &[wgpu::BindGroupEntry {
                        binding: 0,
                        resource: buf.as_entire_binding(),
                    }],
                })
            };
            let bind = bind_for(&uniform);
            let line_bind = bind_for(&line_uniform);
            let cap_bind = bind_for(&cap_uniform);
            self.queue.write_buffer(
                &cap_uniform,
                0,
                bytemuck::bytes_of(&PartUniforms {
                    offset: [0.0, 0.0, 0.0, 3.0],
                    color: part.color,
                    rot: ROT_ID,
                }),
            );
            // Edge colour: the GLB "edge" material, linear 0.05 (mesher.py).
            let edge = PartUniforms {
                offset: [0.0; 4],
                color: EDGE_COLOR,
                rot: ROT_ID,
            };
            self.queue
                .write_buffer(&line_uniform, 0, bytemuck::bytes_of(&edge));
            self.parts.push(PartGpu {
                pos,
                nrm,
                idx,
                idx_count: (part.mesh.indices.len() / 3) as u32,
                line,
                line_count: (part.mesh.lines.len() / 2) as u32,
                uniform,
                bind,
                line_uniform,
                line_bind,
                cap_uniform,
                cap_bind,
                last_offset: [f32::NAN; 4],
                last_color: [f32::NAN; 4],
                last_line: [f32::NAN; 4],
                last_rot: [f32::NAN; 4],
            });
        }
    }

    fn ensure_targets(&mut self, width: u32, height: u32) {
        if let Some(t) = &self.targets {
            if t.width == width && t.height == height {
                return;
            }
        }
        let size = wgpu::Extent3d {
            width,
            height,
            depth_or_array_layers: 1,
        };
        let tex =
            |label: &str, format: wgpu::TextureFormat, usage: wgpu::TextureUsages, samples: u32| {
                self.device.create_texture(&wgpu::TextureDescriptor {
                    label: Some(label),
                    size,
                    mip_level_count: 1,
                    sample_count: samples,
                    dimension: wgpu::TextureDimension::D2,
                    format,
                    usage,
                    view_formats: &[],
                })
            };
        let msaa = tex(
            "msaa",
            wgpu::TextureFormat::Bgra8UnormSrgb,
            wgpu::TextureUsages::RENDER_ATTACHMENT,
            MSAA_SAMPLES,
        );
        let resolve = tex(
            "resolve",
            wgpu::TextureFormat::Bgra8UnormSrgb,
            wgpu::TextureUsages::RENDER_ATTACHMENT | wgpu::TextureUsages::COPY_SRC,
            1,
        );
        let depth = tex(
            "depth",
            DEPTH_FORMAT,
            wgpu::TextureUsages::RENDER_ATTACHMENT,
            MSAA_SAMPLES,
        );
        let msaa_view = msaa.create_view(&wgpu::TextureViewDescriptor::default());
        let resolve_view = resolve.create_view(&wgpu::TextureViewDescriptor::default());
        let depth_view = depth.create_view(&wgpu::TextureViewDescriptor::default());
        self.targets = Some(Targets {
            width,
            height,
            msaa,
            msaa_view,
            resolve,
            resolve_view,
            depth,
            depth_view,
        });
    }

    /// Render one frame and read it back as BGRA bytes. Blocking by design: the app renders on
    /// demand (input, messages, resize), not every frame.
    pub fn render(&mut self, req: &RenderRequest<'_>) -> Result<Frame, String> {
        let t_start = std::time::Instant::now();
        let RenderRequest {
            model,
            camera,
            display,
            section,
            offsets,
            rots,
            baked,
            selected,
            overlays,
            line_sets,
            dark,
            width,
            height,
        } = req;
        self.rots = rots.to_vec();
        self.baked = *baked;
        let (width, height) = (*width, *height);
        if width == 0 || height == 0 {
            return Err("empty viewport".into());
        }
        self.ensure_parts(model);
        self.ensure_targets(width, height);

        // Global uniforms: view-projection, camera, sun, section plane.
        let vp = camera.view_proj(width as f32, height as f32);
        let eye = camera.eye();
        let (clip_n, clip_d) = section.plane(model.bbox);
        let globals = GlobalUniforms {
            view_proj: vp.to_cols_array_2d(),
            camera_pos: [eye.x, eye.y, eye.z, 0.0],
            light_dir: [0.42, -0.35, 0.84, 0.0],
            clip_plane: [clip_n.x, clip_n.y, clip_n.z, clip_d],
            // z: the edge width in pixels (lines.wgsl)
            params: [
                if section.enabled { 1.0 } else { 0.0 },
                1.0,
                EDGE_WIDTH_PX,
                0.0,
            ],
            bg: [
                width as f32 / height as f32,
                if *dark { 1.0 } else { 0.0 },
                width as f32,
                height as f32,
            ],
        };
        self.queue
            .write_buffer(&self.global_buf, 0, bytemuck::bytes_of(&globals));

        let t = self.targets.as_ref().expect("targets ensured");
        // Clone the handles so the pass block can call &mut self methods (bind_part) freely.
        let msaa_view = t.msaa_view.clone();
        let resolve_view = t.resolve_view.clone();
        let depth_view = t.depth_view.clone();
        let resolve = t.resolve.clone();
        let mut encoder = self
            .device
            .create_command_encoder(&wgpu::CommandEncoderDescriptor {
                label: Some("frame"),
            });
        let bg = background(*dark);
        {
            let mut pass = encoder.begin_render_pass(&wgpu::RenderPassDescriptor {
                label: Some("scene"),
                color_attachments: &[Some(wgpu::RenderPassColorAttachment {
                    view: &msaa_view,
                    resolve_target: Some(&resolve_view),
                    depth_slice: None,
                    ops: wgpu::Operations {
                        load: wgpu::LoadOp::Clear(wgpu::Color {
                            r: bg[0] as f64,
                            g: bg[1] as f64,
                            b: bg[2] as f64,
                            a: 1.0,
                        }),
                        store: wgpu::StoreOp::Store,
                    },
                })],
                depth_stencil_attachment: Some(wgpu::RenderPassDepthStencilAttachment {
                    view: &depth_view,
                    depth_ops: Some(wgpu::Operations {
                        load: wgpu::LoadOp::Clear(1.0),
                        store: wgpu::StoreOp::Store,
                    }),
                    stencil_ops: Some(wgpu::Operations {
                        load: wgpu::LoadOp::Clear(0),
                        store: wgpu::StoreOp::Store,
                    }),
                }),
                timestamp_writes: None,
                occlusion_query_set: None,
            });

            // Which parts are ghosted (transparent display or a BLEND material), and in what order.
            let alpha_of = |i: usize| -> f32 {
                let c = model.parts[i].color[3];
                if (display.transparent || model.parts[i].ghosted) && c >= 0.999 {
                    0.25
                } else {
                    c
                }
            };
            let centre_dist = |i: usize| -> f32 {
                let p = &model.parts[i];
                let c = (p.bbox.0 + p.bbox.1) * 0.5 + offsets.get(i).copied().unwrap_or_default();
                (c - eye).length()
            };
            let mut opaque: Vec<usize> = Vec::new();
            let mut translucent: Vec<usize> = Vec::new();
            for (i, part) in model.parts.iter().enumerate() {
                if !part.visible || offsets.get(i).is_none() {
                    continue;
                }
                if alpha_of(i) >= 0.999 {
                    opaque.push(i);
                } else {
                    translucent.push(i);
                }
            }
            // Far parts first (viewer.ts ghost mode: sorted by part centre distance).
            translucent.sort_by(|a, b| {
                centre_dist(*b)
                    .partial_cmp(&centre_dist(*a))
                    .unwrap_or(std::cmp::Ordering::Equal)
            });

            // The background gradient first (no depth): it replaces the flat clear like the
            // webview's CSS gradient behind the transparent canvas.
            pass.set_pipeline(&self.bg);
            pass.set_bind_group(0, &self.global_bind, &[]);
            pass.draw(0..3, 0..1);

            let surface_pipeline = if display.wireframe {
                &self.wire
            } else {
                &self.shaded
            };
            pass.set_pipeline(surface_pipeline);
            for i in &opaque {
                let sel = selected.get(*i).copied().unwrap_or(false);
                self.bind_part(
                    &mut pass,
                    *i,
                    &offsets[*i],
                    sel,
                    model.parts[*i].color,
                    false,
                );
                let pg = &self.parts[*i];
                if let Some(idx) = &pg.idx {
                    pass.set_index_buffer(idx.slice(..), wgpu::IndexFormat::Uint32);
                    pass.draw_indexed(0..pg.idx_count * 3, 0, 0..1);
                }
            }
            // Feature edges over the opaque parts (display flag, on like the webview default).
            if display.edges {
                pass.set_pipeline(&self.lines);
                for i in &opaque {
                    self.bind_part(
                        &mut pass,
                        *i,
                        &offsets[*i],
                        false,
                        model.parts[*i].color,
                        true,
                    );
                    let pg = &self.parts[*i];
                    if pg.line.is_some() {
                        pass.draw(0..6, 0..pg.line_count);
                    }
                }
            }
            // The section cap: for every solid part the plane cuts, fill the cut with its colour.
            if section.enabled && !display.wireframe {
                let (n, d) = section.plane(model.bbox);
                let centre = (model.bbox.0 + model.bbox.1) * 0.5;
                let on_plane = centre - n * (n.dot(centre) - d);
                let half = ((model.bbox.1 - model.bbox.0).length() * 0.75).max(1.0);
                let helper = if n.z.abs() < 0.9 {
                    glam::Vec3::Z
                } else {
                    glam::Vec3::X
                };
                let u = n.cross(helper).normalize() * half;
                let v = n.cross(u).normalize() * half;
                let corners = [
                    on_plane - u - v,
                    on_plane + u - v,
                    on_plane + u + v,
                    on_plane - u - v,
                    on_plane + u + v,
                    on_plane - u + v,
                ];
                let pos: Vec<[f32; 3]> = corners.iter().map(|c| c.to_array()).collect();
                let nrm = vec![n.to_array(); 6];
                if self.plate.is_none() {
                    let mk = |label: &str| {
                        self.device.create_buffer(&wgpu::BufferDescriptor {
                            label: Some(label),
                            size: 6 * 12,
                            usage: wgpu::BufferUsages::VERTEX | wgpu::BufferUsages::COPY_DST,
                            mapped_at_creation: false,
                        })
                    };
                    self.plate = Some((mk("plate pos"), mk("plate nrm")));
                }
                if let Some((pb, nb)) = &self.plate {
                    self.queue.write_buffer(pb, 0, bytemuck::cast_slice(&pos));
                    self.queue.write_buffer(nb, 0, bytemuck::cast_slice(&nrm));
                }
                for i in &opaque {
                    let off = offsets[*i];
                    if self.parts[*i].idx.is_none() {
                        continue;
                    }
                    let cap_color = model.parts[*i].color;
                    for count_up in [true, false] {
                        pass.set_pipeline(if count_up {
                            &self.cap_inc
                        } else {
                            &self.cap_dec
                        });
                        self.bind_part(&mut pass, *i, &off, false, cap_color, false);
                        let pg = &self.parts[*i];
                        if let Some(idx) = &pg.idx {
                            pass.set_index_buffer(idx.slice(..), wgpu::IndexFormat::Uint32);
                            pass.draw_indexed(0..pg.idx_count * 3, 0, 0..1);
                        }
                    }
                    let pg = &self.parts[*i];
                    if let Some((pb, nb)) = &self.plate {
                        pass.set_pipeline(&self.cap_plate);
                        pass.set_stencil_reference(0);
                        pass.set_bind_group(0, &self.global_bind, &[]);
                        pass.set_bind_group(1, &pg.cap_bind, &[]);
                        pass.set_vertex_buffer(0, pb.slice(..));
                        pass.set_vertex_buffer(1, nb.slice(..));
                        pass.draw(0..6, 0..1);
                    }
                }
            }
            // Ghosted and alpha parts last, no depth write, sorted by distance.
            pass.set_pipeline(&self.ghost);
            for i in &translucent {
                let sel = selected.get(*i).copied().unwrap_or(false);
                self.bind_part(
                    &mut pass,
                    *i,
                    &offsets[*i],
                    sel,
                    model.parts[*i].color,
                    false,
                );
                let pg = &self.parts[*i];
                if let Some(idx) = &pg.idx {
                    pass.set_index_buffer(idx.slice(..), wgpu::IndexFormat::Uint32);
                    pass.draw_indexed(0..pg.idx_count * 3, 0, 0..1);
                }
            }
            // Face overlays (the picked face): over the model, pulled a little towards the eye.
            if !overlays.is_empty() {
                while self.overlay_slots.len() < overlays.len() {
                    let buf = self.device.create_buffer(&wgpu::BufferDescriptor {
                        label: Some("overlay uniforms"),
                        size: std::mem::size_of::<PartUniforms>() as u64,
                        usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST,
                        mapped_at_creation: false,
                    });
                    let bind = self.device.create_bind_group(&wgpu::BindGroupDescriptor {
                        label: Some("overlay bind"),
                        layout: &self.part_layout,
                        entries: &[wgpu::BindGroupEntry {
                            binding: 0,
                            resource: buf.as_entire_binding(),
                        }],
                    });
                    self.overlay_slots.push((buf, bind));
                }
                pass.set_pipeline(&self.highlight);
                for (k, ov) in overlays.iter().enumerate() {
                    let (Some(pg), Some(part)) =
                        (self.parts.get(ov.part), model.parts.get(ov.part))
                    else {
                        continue;
                    };
                    if !part.visible || ov.tri_count == 0 {
                        continue;
                    }
                    let Some(idx) = &pg.idx else { continue };
                    let o = offsets.get(ov.part).copied().unwrap_or_default();
                    let (buf, bind) = &self.overlay_slots[k];
                    self.queue.write_buffer(
                        buf,
                        0,
                        bytemuck::bytes_of(&PartUniforms {
                            offset: [o.x, o.y, o.z, 2.0],
                            color: ov.color,
                            rot: ROT_ID,
                        }),
                    );
                    pass.set_bind_group(0, &self.global_bind, &[]);
                    pass.set_bind_group(1, bind, &[]);
                    pass.set_vertex_buffer(0, pg.pos.slice(..));
                    pass.set_vertex_buffer(1, pg.nrm.slice(..));
                    pass.set_index_buffer(idx.slice(..), wgpu::IndexFormat::Uint32);
                    pass.draw_indexed(ov.tri_start * 3..(ov.tri_start + ov.tri_count) * 3, 0, 0..1);
                }
            }
            // Line sets (explode trails, measure leaders): over everything, no depth test, no clip.
            for (k, set) in line_sets.iter().enumerate() {
                let bytes = (set.points.len() / 2 * 2 * 12) as u64;
                if bytes == 0 {
                    continue;
                }
                if self.line_slots.get(k).is_none_or(|s| s.cap < bytes) {
                    let cap = bytes.next_power_of_two().max(256);
                    let buf = self.device.create_buffer(&wgpu::BufferDescriptor {
                        label: Some("line set"),
                        size: cap,
                        usage: wgpu::BufferUsages::VERTEX | wgpu::BufferUsages::COPY_DST,
                        mapped_at_creation: false,
                    });
                    let uniform = self.device.create_buffer(&wgpu::BufferDescriptor {
                        label: Some("line set uniform"),
                        size: std::mem::size_of::<PartUniforms>() as u64,
                        usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST,
                        mapped_at_creation: false,
                    });
                    let bind = self.device.create_bind_group(&wgpu::BindGroupDescriptor {
                        label: Some("line set bind"),
                        layout: &self.part_layout,
                        entries: &[wgpu::BindGroupEntry {
                            binding: 0,
                            resource: uniform.as_entire_binding(),
                        }],
                    });
                    let slot = LineSlot {
                        buf,
                        cap,
                        uniform,
                        bind,
                    };
                    if k < self.line_slots.len() {
                        self.line_slots[k] = slot;
                    } else {
                        self.line_slots.push(slot);
                    }
                }
                let slot = &self.line_slots[k];
                let pts: Vec<[f32; 3]> = set.points[..bytes as usize / 12]
                    .iter()
                    .map(|p| p.to_array())
                    .collect();
                self.queue
                    .write_buffer(&slot.buf, 0, bytemuck::cast_slice(&pts));
                self.queue.write_buffer(
                    &slot.uniform,
                    0,
                    bytemuck::bytes_of(&PartUniforms {
                        offset: [0.0; 4],
                        color: set.color,
                        rot: ROT_ID,
                    }),
                );
                pass.set_pipeline(&self.axes);
                pass.set_bind_group(0, &self.global_bind, &[]);
                pass.set_bind_group(1, &slot.bind, &[]);
                pass.set_vertex_buffer(0, slot.buf.slice(..bytes));
                pass.draw(0..(bytes / 12) as u32, 0..1);
            }
            // The axes over everything (display flag; viewer.ts drawAxes, renderOrder 11).
            if display.axes {
                let radius = ((model.bbox.1 - model.bbox.0) * 0.5).length();
                self.ensure_axes(radius);
                if let Some(ax) = &self.axes_gpu {
                    pass.set_pipeline(&self.axes);
                    pass.set_bind_group(0, &self.global_bind, &[]);
                    pass.set_vertex_buffer(0, ax.pos.slice(..));
                    for axis in 0..3 {
                        pass.set_bind_group(1, &ax.binds[axis], &[]);
                        pass.draw(axis as u32 * 2..axis as u32 * 2 + 2, 0..1);
                    }
                }
            }
        }
        let t_render = t_start.elapsed();
        self.queue.submit(std::iter::once(encoder.finish()));
        // Pipelined readback: this frame's copy runs on the GPU; the frame kicked by the
        // previous render is taken now (the GPU worked while this frame encoded).
        self.kick_readback(width, height, &resolve);
        // On demand (the app) the frame just drawn is the one to show: a still picture after the last input must be
        // the latest state, not the one before it. Only the bench renders back to back and takes the pipelined path.
        let taken = if self.pipelined {
            self.ready.take()
        } else {
            self.ready = None;
            None
        };
        let frame = match taken {
            Some(r) => self.take_frame(r)?,
            // Not pipelined, the very first frame, or after a size change: wait for the one just kicked.
            None => {
                let p = self.pending.take().expect("a frame was just kicked");
                self.take_frame(p)?
            }
        };
        self.ready = if self.pipelined {
            self.pending.take()
        } else {
            None
        };
        let total = t_start.elapsed();
        self.last_timings = crate::Timings {
            render_ms: t_render.as_secs_f64() * 1e3,
            readback_ms: (total - t_render).as_secs_f64() * 1e3,
            convert_ms: 0.0,
            total_ms: total.as_secs_f64() * 1e3,
        };
        Ok(frame)
    }

    /// Bind one part for a draw: upload its uniforms only when they changed, then the buffers.
    fn bind_part(
        &mut self,
        pass: &mut wgpu::RenderPass<'_>,
        i: usize,
        offset: &glam::Vec3,
        selected: bool,
        color: [f32; 4],
        line: bool,
    ) {
        let rot = self.rots.get(i).copied().unwrap_or(ROT_ID);
        let baked = self.baked;
        let pg = &mut self.parts[i];
        let want = [
            offset.x,
            offset.y,
            offset.z,
            if baked {
                4.0
            } else if selected {
                1.0
            } else {
                0.0
            },
        ];
        // Upload only what changed: orbiting frames change no part uniforms at all.
        if line {
            if pg.last_line != want || pg.last_rot != rot {
                self.queue.write_buffer(
                    &pg.line_uniform,
                    0,
                    bytemuck::bytes_of(&PartUniforms {
                        offset: want,
                        color: EDGE_COLOR,
                        rot,
                    }),
                );
                pg.last_line = want;
                pg.last_rot = rot;
            }
        } else if pg.last_offset != want || pg.last_color != color || pg.last_rot != rot {
            self.queue.write_buffer(
                &pg.uniform,
                0,
                bytemuck::bytes_of(&PartUniforms {
                    offset: want,
                    color,
                    rot,
                }),
            );
            pg.last_offset = want;
            pg.last_color = color;
            pg.last_rot = rot;
        }
        let bind = if line { &pg.line_bind } else { &pg.bind };
        pass.set_bind_group(0, &self.global_bind, &[]);
        pass.set_bind_group(1, bind, &[]);
        // The edge pass reads the part's own LINES buffer. (It used to get the triangle positions here, so the "edges" were
        // pairs of mesh vertices: chords across the corners, a stray diagonal, and the real edges missing.)
        match (&pg.line, line) {
            (Some(l), true) => pass.set_vertex_buffer(0, l.slice(..)),
            _ => pass.set_vertex_buffer(0, pg.pos.slice(..)),
        }
        pass.set_vertex_buffer(1, pg.nrm.slice(..));
    }

    /// Submit the resolve copy into a free readback slot and start its async map.
    fn kick_readback(&mut self, width: u32, height: u32, resolve: &wgpu::Texture) {
        // A slot is free when neither the in-flight nor the ready frame holds it; on a size
        // change the slot's buffer is recreated.
        let pending_slot = self.pending.as_ref().map(|(p, _, _, _)| *p);
        let ready_slot = self.ready.as_ref().map(|(p, _, _, _)| *p);
        let free = (0..self.readback.len())
            .find(|i| Some(*i) != pending_slot && Some(*i) != ready_slot)
            .expect("a free readback slot");
        let stale = matches!(&self.readback[free], Some((_, w, h)) if *w != width || *h != height);
        if self.readback[free].is_none() || stale {
            let rows = (width as u64 * 4).next_multiple_of(ROW_ALIGN) / 4;
            self.readback[free] = Some((
                self.device.create_buffer(&wgpu::BufferDescriptor {
                    label: Some("readback"),
                    size: rows * height as u64 * 4,
                    usage: wgpu::BufferUsages::COPY_DST | wgpu::BufferUsages::MAP_READ,
                    mapped_at_creation: false,
                }),
                width,
                height,
            ));
        }
        let (buf, _, _) = self.readback[free].as_ref().expect("slot created");
        let rows = (width as u64 * 4).next_multiple_of(ROW_ALIGN) / 4;
        let mut encoder = self
            .device
            .create_command_encoder(&wgpu::CommandEncoderDescriptor {
                label: Some("readback"),
            });
        encoder.copy_texture_to_buffer(
            wgpu::TexelCopyTextureInfo {
                texture: resolve,
                mip_level: 0,
                origin: wgpu::Origin3d::ZERO,
                aspect: wgpu::TextureAspect::All,
            },
            wgpu::TexelCopyBufferInfo {
                buffer: buf,
                layout: wgpu::TexelCopyBufferLayout {
                    offset: 0,
                    bytes_per_row: Some((rows * 4) as u32),
                    rows_per_image: Some(height),
                },
            },
            wgpu::Extent3d {
                width,
                height,
                depth_or_array_layers: 1,
            },
        );
        self.queue.submit(std::iter::once(encoder.finish()));
        let (tx, rx) = std::sync::mpsc::channel();
        buf.map_async(wgpu::MapMode::Read, .., move |r| {
            let _ = tx.send(r);
        });
        self.pending = Some((free, width, height, rx));
    }

    /// Wait for a kicked copy and return its bytes as the frame.
    fn take_frame(
        &mut self,
        (slot, width, height, rx): (
            usize,
            u32,
            u32,
            std::sync::mpsc::Receiver<Result<(), wgpu::BufferAsyncError>>,
        ),
    ) -> Result<Frame, String> {
        loop {
            match rx.try_recv() {
                Ok(Ok(())) => break,
                Ok(Err(e)) => return Err(format!("readback map: {e:?}")),
                Err(_) => {
                    // Block briefly; a timeout just means "try again". The GPU has been
                    // working since this frame's encode started, so this wait is short.
                    if let Err(e) = self.device.poll(wgpu::PollType::Wait {
                        submission_index: None,
                        timeout: Some(std::time::Duration::from_millis(2)),
                    }) {
                        if !matches!(e, wgpu::PollError::Timeout) {
                            return Err(format!("poll: {e:?}"));
                        }
                    }
                }
            }
        }
        let (buf, _, _) = self.readback[slot].as_ref().expect("slot");
        let rows = ((width as u64 * 4).next_multiple_of(ROW_ALIGN) / 4) as usize;
        let mapped = buf.get_mapped_range(..);
        let mut data = Vec::with_capacity(rows * height as usize * 4);
        for row in 0..height as usize {
            let start = row * rows * 4;
            data.extend_from_slice(&mapped[start..start + width as usize * 4]);
        }
        drop(mapped);
        buf.unmap();
        Ok(Frame {
            width,
            height,
            data,
        })
    }
}
