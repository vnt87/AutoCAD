// The markup of the viewer, copied from the `<section id="viewer">` of app/src/renderer/index.html (the Electron app) so
// that the reused tools find the ids they were written for. Left out: the cards of the app (selection, measure, build
// error, preview banner, analysis and animation bars), which belong to features the Rust shell does not host in the
// webview. Keep the ids and classes as they are in index.html.
export const VIEWER_HTML = `
<section id="viewer" aria-label="3D view">
  <div id="viewer-msg"></div>

  <div id="viewer-busy" class="vbusy" hidden>
    <div class="float vb-card" role="status" aria-live="polite">
      <div class="vb-hd"><span class="spin"><i data-icon="spin" data-size="16" data-stroke="2.4"></i></span><b id="viewer-busy-title"></b><span class="grow"></span><span id="viewer-busy-time" class="c3 small"></span></div>
      <div id="viewer-busy-detail" class="vb-sub"></div>
      <div id="viewer-busy-bar" class="vb-bar indet"><div id="viewer-busy-fill"></div></div>
      <div class="sc-actions"><button id="btn-busy-cancel" class="btn sm" title="Cancel the preparation and close the tool (Escape)">Cancel</button></div>
    </div>
  </div>

  <div id="tree" class="tree" aria-label="Structure tree"></div>
  <div id="vtop" class="vtop">
    <span id="tree-space" class="treespace"></span>
    <span class="grow"></span>
    <div id="dock" class="float dock" role="toolbar" aria-label="Tools">
      <button id="btn-measure" aria-pressed="false" disabled title="Measure needs the exact geometry service, which the Rust app does not host yet"><i data-icon="ruler"></i><span class="lbl">Measure</span></button>
      <button id="btn-section" aria-pressed="false" title="Section: cut the model open at a plane (normal to X, Y, Z or parallel to a face)"><i data-icon="section"></i><span class="lbl">Section</span></button>
      <button id="btn-explode" aria-pressed="false" title="Explode: pull the parts apart for display, standard parts along their axis"><i data-icon="explode"></i><span class="lbl">Explode</span></button>
      <span class="vsep"></span>
      <button id="btn-sketch" aria-pressed="false" title="Edit by hand: draw on a flat face, then cut the shape in or add it on"><i data-icon="pen"></i><span class="lbl">Edit</span></button>
      <button id="btn-pin" aria-pressed="false" title="Change: click a spot or circle it and write what should change there"><i data-icon="pin"></i><span class="lbl">Change</span></button>
      <button id="btn-mark" title="Mark up the viewer image and send it to the agent"><i data-icon="camera"></i><span class="lbl">Mark up</span></button>
    </div>
    <span class="grow"></span>
    <span class="cubespace"></span>
  </div>

  <div id="cube" class="cube">
    <div id="cube-view" class="cube-view" role="img" aria-label="View cube" title="Click a side, edge or corner: view from there. Drag to rotate the view."></div>
    <div class="vbtns">
      <button data-view="fit" aria-label="Fit all" title="Fit all"><i data-icon="fit"></i></button>
      <button data-view="iso" aria-label="Default view" title="Default view (isometric)"><i data-icon="home"></i></button>
      <button id="btn-axes" aria-pressed="false" aria-label="Origin and axes" title="Origin and axes: X red, Y green, Z blue"><i data-icon="axes"></i></button>
      <button id="btn-display" aria-haspopup="menu" aria-expanded="false" aria-label="Display" title="Display: edges, wireframe, transparent, origin and axes, and views"><i data-icon="layers"></i></button>
    </div>
  </div>

  <div id="cards" class="cards">
    <div id="explode-card" class="float excard" hidden>
      <div class="mc-hd"><span class="mc-ico"><i data-icon="explode" data-size="16"></i></span><b>Exploded view</b><span class="grow"></span>
        <button id="btn-explode-close" class="ibtn s" aria-label="Close exploded view" title="Close exploded view (puts the model back together)"><i data-icon="x" data-size="14" data-stroke="2"></i></button></div>
      <div class="sx-pos">
        <label for="explode-range">Distance</label>
        <input id="explode-range" type="range" min="0" max="100" step="1" aria-label="Explosion distance in percent">
        <span id="explode-value" class="ex-val"></span>
      </div>
      <div class="ex-steps">
        <button id="btn-explode-back" class="ibtn s" aria-label="Step back" title="One step back (assemble)"><i data-icon="stepback" data-size="15"></i></button>
        <button id="btn-explode-assemble" class="ibtn s ex-rev" aria-label="Play assembly" title="Play the assembly step by step"><i data-icon="play" data-size="15"></i></button>
        <button id="btn-explode-play" class="ibtn s" aria-label="Play disassembly" title="Play the disassembly step by step"><i data-icon="play" data-size="15"></i></button>
        <button id="btn-explode-next" class="ibtn s" aria-label="Step forward" title="One step forward (disassemble)"><i data-icon="stepfwd" data-size="15"></i></button>
        <span id="explode-step" class="ex-step"></span>
        <select id="explode-speed" class="ex-speed" aria-label="Playback speed" title="Playback speed"><option value="0.25">0.25×</option><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option></select>
        <button id="btn-explode-agent" class="ibtn s" aria-label="Send the order to the agent" title="Add the disassembly order to the agent's input"><i data-icon="send" data-size="15"></i></button>
      </div>
      <div id="explode-names" class="ex-names" hidden></div>
      <div id="explode-hint" class="mc-hint" hidden></div>
      <div class="sc-actions">
        <button id="btn-explode-trails" class="btn sm" aria-pressed="true" title="Show dashed paths from the assembled position to the current position"><i data-icon="line" data-size="14" data-stroke="1.9"></i>Paths</button>
        <button id="btn-explode-fit" class="btn sm" title="Fit the exploded model into the view"><i data-icon="fit" data-size="14" data-stroke="1.9"></i>Fit</button>
      </div>
    </div>

    <div id="section-card" class="float sectcard" hidden>
      <div class="mc-hd"><span class="mc-ico"><i data-icon="section" data-size="16"></i></span><b>Section</b><span class="grow"></span>
        <button id="btn-section-close" class="ibtn s" aria-label="Remove section" title="Remove section"><i data-icon="x" data-size="14" data-stroke="2"></i></button></div>
      <div id="section-axes" class="seg" role="radiogroup" aria-label="Section plane">
        <button data-axis="x" role="radio" aria-checked="true" title="Plane normal to the X axis">X</button>
        <button data-axis="y" role="radio" aria-checked="false" title="Plane normal to the Y axis">Y</button>
        <button data-axis="z" role="radio" aria-checked="false" title="Plane normal to the Z axis">Z</button>
        <button data-axis="face" role="radio" aria-checked="false" title="Parallel to a planar face: then click the face in the model"><i data-icon="target" data-size="13" data-stroke="2"></i>Face</button>
      </div>
      <div class="sx-pos">
        <label id="section-label" for="section-value">X =</label>
        <input id="section-range" type="range" aria-label="Position of the section plane">
        <span class="sx-val"><input id="section-value" type="text" inputmode="decimal" spellcheck="false" autocomplete="off" aria-label="Position of the section plane" title="Enter a value or a calculation (20 - 2.5, 1.5 in, 1-1/2 in) and press Enter. Arrow keys: 1 mm, with Shift 10 mm, with Alt 0.1 mm"><span id="section-unit" class="c3">mm</span></span>
      </div>
      <div id="section-hint" class="mc-hint"></div>
      <div class="sc-actions">
        <button id="btn-section-flip" class="btn sm" title="Cut away the other side"><i data-icon="flip" data-size="14" data-stroke="1.9"></i>Flip side</button>
        <button id="btn-section-look" class="btn sm" title="Look straight at the cut face"><i data-icon="eye" data-size="14" data-stroke="1.9"></i>Look at section</button>
      </div>
    </div>
  </div>

  <div id="markup" class="markup" hidden>
    <canvas id="mark-canvas" aria-label="Canvas"></canvas>
    <div class="mk-frame"></div>
    <input id="mark-text" class="mk-text" type="text" spellcheck="false" autocomplete="off" aria-label="Markup text" hidden>
    <div id="mark-tools" class="float dock mk-tools" role="toolbar" aria-label="Markup">
      <span class="mk-title"><i data-icon="camera" data-size="15"></i><b>Markup</b></span><span class="vsep"></span>
      <button data-tool="select" aria-pressed="false" aria-label="Select" title="Select: click a shape and drag it. Corners scale (Shift: keep aspect ratio), the dot on top rotates (Shift: 15° steps), Del deletes, double-click edits text"><i data-icon="pointer"></i></button>
      <button data-tool="pen" aria-pressed="true" aria-label="Pen" title="Pen: draw freely"><i data-icon="pen"></i></button>
      <button data-tool="line" aria-pressed="false" aria-label="Line" title="Line: drag from start to end (with Shift: in 15° steps)"><i data-icon="line"></i></button>
      <button data-tool="arrow" aria-pressed="false" aria-label="Arrow" title="Arrow: drag from start to tip (with Shift: in 15° steps)"><i data-icon="arrow"></i></button>
      <button data-tool="rect" aria-pressed="false" aria-label="Rectangle" title="Rectangle (with Shift: square)"><i data-icon="square"></i></button>
      <button data-tool="ellipse" aria-pressed="false" aria-label="Circle" title="Circle or ellipse (with Shift: circle)"><i data-icon="circle"></i></button>
      <button data-tool="text" aria-pressed="false" aria-label="Text" title="Text: click the spot, type, Enter. Click a text to edit it"><i data-icon="text"></i></button>
      <span class="vsep"></span>
      <button id="btn-mark-color" class="mk-colorbtn" aria-haspopup="menu" aria-expanded="false" aria-label="Color" title="Color (also applies to the selected shape)"><span id="mark-color-sw" class="swatch"></span><i data-icon="down" data-size="12" data-stroke="2"></i></button>
      <span class="vsep"></span>
      <button id="btn-mark-undo" aria-label="Undo" title="Undo (Ctrl Z), redo with Ctrl Y" disabled><i data-icon="undo"></i></button>
      <button id="btn-mark-delete" aria-label="Delete" title="Delete the selected shape (Del)" disabled><i data-icon="trash"></i></button>
      <span class="vsep"></span>
      <button id="btn-mark-grid" aria-pressed="false" title="Turn the grid on and off. It is part of the image, lines, arrows and shapes snap to it (Alt while dragging: free)"><i data-icon="grid"></i><span class="lbl">Grid</span></button>
      <button id="btn-mark-blank" aria-pressed="false" title="Draw on a blank canvas instead of the viewer image"><i data-icon="image"></i><span class="lbl">Blank canvas</span></button>
    </div>
    <div id="mark-hint" class="float mk-hint"></div>
    <div class="mk-actions">
      <button id="btn-mark-cancel" class="btn" title="Discard the drawing (Escape)">Cancel</button>
      <button id="btn-mark-send" class="btn primary" title="Save as PNG in .soma/feedback/ and add its path to the agent's input"><i data-icon="send" data-size="15" data-stroke="2"></i>Send to agent</button>
    </div>
  </div>
</section>

<div id="menu-display" class="menu" role="menu" hidden>
  <div class="mh">DISPLAY</div>
  <button class="mi keep" role="menuitemcheckbox" data-display="edges" aria-checked="true"><span class="chk"><i data-icon="check" data-size="15" data-stroke="2.2"></i></span><span>Edges</span></button>
  <button class="mi keep" role="menuitemcheckbox" data-display="wire" aria-checked="false"><span class="chk"><i data-icon="check" data-size="15" data-stroke="2.2"></i></span><span>Wireframe</span></button>
  <button class="mi keep" role="menuitemcheckbox" data-display="ghost" aria-checked="false"><span class="chk"><i data-icon="check" data-size="15" data-stroke="2.2"></i></span><span>Transparent</span></button>
  <button class="mi keep" role="menuitemcheckbox" data-display="axes" aria-checked="false"><span class="chk"><i data-icon="check" data-size="15" data-stroke="2.2"></i></span><span>Origin and axes</span></button>
  <div class="msep"></div>
  <div class="mh">VIEW</div>
  <div class="chips views">
    <button class="chip" data-view="front">Front</button><button class="chip" data-view="back">Back</button><button class="chip" data-view="left">Left</button>
    <button class="chip" data-view="right">Right</button><button class="chip" data-view="top">Top</button><button class="chip" data-view="bottom">Bottom</button>
  </div>
  <div class="mnote">Double-click the model to set the pivot. The mouse wheel zooms to the mouse position, the right mouse button pans. “Fit” next to the cube resets.</div>
</div>

<div id="menu-mark-color" class="menu" role="menu" aria-label="Markup color" hidden>
  <div class="mh">COLOR</div>
  <div class="mk-palette">
    <button data-color="orange" aria-pressed="true" aria-label="Orange" title="Orange" style="--c:var(--mk-orange)"></button>
    <button data-color="red" aria-pressed="false" aria-label="Red" title="Red" style="--c:var(--mk-red)"></button>
    <button data-color="pink" aria-pressed="false" aria-label="Pink" title="Pink" style="--c:var(--mk-pink)"></button>
    <button data-color="violet" aria-pressed="false" aria-label="Violet" title="Violet" style="--c:var(--mk-violet)"></button>
    <button data-color="blue" aria-pressed="false" aria-label="Blue" title="Blue" style="--c:var(--mk-blue)"></button>
    <button data-color="cyan" aria-pressed="false" aria-label="Cyan" title="Cyan" style="--c:var(--mk-cyan)"></button>
    <button data-color="green" aria-pressed="false" aria-label="Green" title="Green" style="--c:var(--mk-green)"></button>
    <button data-color="yellow" aria-pressed="false" aria-label="Yellow" title="Yellow" style="--c:var(--mk-yellow)"></button>
    <button data-color="white" aria-pressed="false" aria-label="White" title="White" style="--c:var(--mk-white)"></button>
    <button data-color="black" aria-pressed="false" aria-label="Black" title="Black" style="--c:var(--mk-black)"></button>
  </div>
  <div class="msep"></div>
  <label class="mi keep mk-custom" title="Choose any color in the color dialog"><input id="mark-color-custom" type="color" value="#f29a38"><span>Custom color …</span></label>
  <div class="mnote">If a shape is selected, it gets the color right away.</div>
</div>

<div id="toast" role="status" hidden></div>
`;
