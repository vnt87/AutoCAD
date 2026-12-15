//! Decoding a video file to BGRA frames, for the native video player (Windows: Media Foundation's source reader, which
//! plays the H.264 MP4s of `soma render`; other systems say they cannot). One frame at a time, on the caller's thread.

pub struct Frame {
    /// Seconds from the start.
    pub t: f64,
    pub w: u32,
    pub h: u32,
    /// BGRA, rows top to bottom, opaque.
    pub bgra: Vec<u8>,
}

#[cfg(windows)]
pub use win::Decoder;

#[cfg(not(windows))]
pub struct Decoder;

#[cfg(not(windows))]
impl Decoder {
    pub fn open(_path: &std::path::Path) -> Result<Self, String> {
        Err("This system has no video decoder in LazyCAD yet.".into())
    }
    pub fn duration(&self) -> f64 {
        0.0
    }
    pub fn seek(&mut self, _t: f64) -> Result<(), String> {
        Ok(())
    }
    pub fn next_frame(&mut self) -> Result<Option<Frame>, String> {
        Ok(None)
    }
}

#[cfg(windows)]
mod win {
    use super::Frame;
    use windows::Win32::Media::MediaFoundation::*;
    use windows::Win32::System::Com::{COINIT_MULTITHREADED, CoInitializeEx};
    use windows::core::{GUID, HSTRING};

    pub struct Decoder {
        reader: IMFSourceReader,
        w: u32,
        h: u32,
        /// Bytes per row in the buffers (negative: the picture is stored bottom-up).
        stride: i32,
        duration: f64,
    }

    // SAFETY: the decoder lives in the viewport, which only the UI thread touches.
    unsafe impl Send for Decoder {}

    fn e(what: &str, err: windows::core::Error) -> String {
        format!("{what}: {err}")
    }

    const STREAM: u32 = MF_SOURCE_READER_FIRST_VIDEO_STREAM.0 as u32;

    impl Decoder {
        pub fn open(path: &std::path::Path) -> Result<Self, String> {
            unsafe {
                // Already initialised by gpui in another mode is fine (RPC_E_CHANGED_MODE): only MFStartup must work
                let _ = CoInitializeEx(None, COINIT_MULTITHREADED);
                MFStartup(MF_VERSION, MFSTARTUP_FULL).map_err(|x| e("Media Foundation", x))?;
                let mut attrs = None;
                MFCreateAttributes(&mut attrs, 2).map_err(|x| e("attributes", x))?;
                let attrs = attrs.ok_or("no attributes")?;
                // the reader converts the colours (YUV to RGB) itself
                attrs
                    .SetUINT32(&MF_SOURCE_READER_ENABLE_VIDEO_PROCESSING, 1)
                    .map_err(|x| e("attributes", x))?;
                let url = HSTRING::from(path.as_os_str());
                let reader = MFCreateSourceReaderFromURL(&url, &attrs)
                    .map_err(|x| e("This video cannot be opened", x))?;
                let want = MFCreateMediaType().map_err(|x| e("media type", x))?;
                want.SetGUID(&MF_MT_MAJOR_TYPE, &MFMediaType_Video)
                    .map_err(|x| e("media type", x))?;
                want.SetGUID(&MF_MT_SUBTYPE, &MFVideoFormat_RGB32)
                    .map_err(|x| e("media type", x))?;
                reader
                    .SetCurrentMediaType(STREAM, None, &want)
                    .map_err(|x| e("This video's format cannot be decoded here", x))?;
                reader
                    .SetStreamSelection(STREAM, true)
                    .map_err(|x| e("stream", x))?;
                let got = reader
                    .GetCurrentMediaType(STREAM)
                    .map_err(|x| e("media type", x))?;
                let size = got
                    .GetUINT64(&MF_MT_FRAME_SIZE)
                    .map_err(|x| e("frame size", x))?;
                let (w, h) = ((size >> 32) as u32, size as u32);
                let stride = got
                    .GetUINT32(&MF_MT_DEFAULT_STRIDE)
                    .map(|s| s as i32)
                    .unwrap_or(w as i32 * 4);
                // 100 ns units
                let duration = reader
                    .GetPresentationAttribute(
                        MF_SOURCE_READER_MEDIASOURCE.0 as u32,
                        &MF_PD_DURATION,
                    )
                    .ok()
                    .and_then(|v| u64::try_from(&v).ok())
                    .map_or(0.0, |d| d as f64 / 1e7);
                if w == 0 || h == 0 {
                    return Err("The video has no picture size.".into());
                }
                Ok(Self {
                    reader,
                    w,
                    h,
                    stride,
                    duration,
                })
            }
        }

        pub fn duration(&self) -> f64 {
            self.duration
        }

        pub fn seek(&mut self, t: f64) -> Result<(), String> {
            let pos = windows::Win32::System::Com::StructuredStorage::PROPVARIANT::from(
                (t.max(0.0) * 1e7) as i64,
            );
            unsafe {
                self.reader
                    .SetCurrentPosition(&GUID::zeroed(), &pos)
                    .map_err(|x| e("seek", x))
            }
        }

        /// The next picture, `None` at the end.
        pub fn next_frame(&mut self) -> Result<Option<Frame>, String> {
            unsafe {
                loop {
                    let mut flags = 0u32;
                    let mut ts = 0i64;
                    let mut sample: Option<IMFSample> = None;
                    self.reader
                        .ReadSample(
                            STREAM,
                            0,
                            None,
                            Some(&mut flags),
                            Some(&mut ts),
                            Some(&mut sample),
                        )
                        .map_err(|x| e("decoding", x))?;
                    if flags & MF_SOURCE_READERF_ENDOFSTREAM.0 as u32 != 0 {
                        return Ok(None);
                    }
                    let Some(sample) = sample else { continue };
                    let buf = sample
                        .ConvertToContiguousBuffer()
                        .map_err(|x| e("decoding", x))?;
                    let mut ptr = std::ptr::null_mut();
                    let mut len = 0u32;
                    buf.Lock(&mut ptr, None, Some(&mut len))
                        .map_err(|x| e("decoding", x))?;
                    let row = self.stride.unsigned_abs() as usize;
                    let (w, h) = (self.w as usize, self.h as usize);
                    let mut out = vec![0u8; w * h * 4];
                    let src = std::slice::from_raw_parts(ptr, len as usize);
                    for y in 0..h {
                        let sy = if self.stride < 0 { h - 1 - y } else { y };
                        let from = sy * row;
                        if from + w * 4 > src.len() {
                            break;
                        }
                        out[y * w * 4..(y + 1) * w * 4].copy_from_slice(&src[from..from + w * 4]);
                    }
                    let _ = buf.Unlock();
                    // RGB32 leaves the fourth byte undefined: opaque
                    for px in out.chunks_exact_mut(4) {
                        px[3] = 255;
                    }
                    return Ok(Some(Frame {
                        t: ts as f64 / 1e7,
                        w: self.w,
                        h: self.h,
                        bgra: out,
                    }));
                }
            }
        }
    }
}
