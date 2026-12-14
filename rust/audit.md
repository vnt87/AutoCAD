# Feature parity audit: Rust/GPUI port vs Electron app

Static read of the code, nothing was run. DONE only when a Rust code path exists and is wired to the UI; logic that lives only in
`soma-core` without a caller under `rust/app/src` counts as MISSING. Viewer tools reused from the Electron renderer modules
(`rust/viewer/src/main.ts`, `extras.ts`, `dom.ts`) count as DONE. Voice input is out of scope (AI23, not scored).
Effort: S = a button, binding or wiring of existing core; M = new UI plus some logic; L = new subsystem.

Re-checked 2026-12-14 against the code at `86fd41c`. The first audit was written inside commit `e1643dc` and counted modules
that landed with that same commit (`start_ui.rs`, `agent_tabs.rs`, `agent_x.rs`, `filetree_ops.rs`, `project_ops.rs`,
`pdf_view.rs`, `skills_lib.rs`, `shortcuts.rs`, `videos.rs`, `viewer_tools.rs`, `drawings_ext.rs`, `external_cmds.rs`,
`chatview.rs`, `folders.rs`, `cqio.rs`, `treeview.rs`, `pdfpages.rs`, `skilllibrary.rs`, `buildrun.rs`) as missing.
ISSUES.md I-024 to I-039 were hints; the code was the ground truth.

Totals (202 scored rows, AI23 out of scope): DONE 191, PARTIAL 8, MISSING 3. Weighted score (PARTIAL = 0.5):
195 / 202 = 96.5 percent (the first audit said 118.5 / 202 = 58.7 percent).

| id | area | feature | Electron source | status | Rust evidence / what is missing | effort |
| --- | --- | --- | --- | --- | --- | --- |
| W01 | Window | Layout: top bar, rail, side panel, code column, viewer, history strip, agent column | index.html, style.css | DONE | app/src/app/shell.rs `body()` | M |
| W02 | Window | Column toggle buttons (sidebar, code, agent) | main.ts btn-lay-* | DONE | shell.rs `top_bar` toggles | S |
| W03 | Window | Ctrl 1 / 2 / 3 toggle sidebar, code, agent | main.ts:1629 | DONE | shortcuts.rs `secondary-1/2/3` -> `ToggleSidebar/Code/Agent`, handled in app.rs | S |
| W04 | Window | F1 opens/closes Help | main.ts:345 | DONE | shortcuts.rs `f1` -> `ToggleHelp` (global) | S |
| W05 | Window | F3 expands/collapses structure tree | main.ts:1621 | DONE | shortcuts.rs `f3` -> `ToggleTree`; viewer/src/tools2.ts | S |
| W06 | Window | Rail with three groups and "new result" dots on Analysis/Animation/Drawings | index.html nav#rail | PARTIAL | shell.rs `rail()` `item()` has no dot; the new marks live only inside the Analysis list (analysis_panel.rs `seen`) | S |
| W07 | Window | Esc on start page returns to the open model; "Back to the model" button | main.ts:2204, btn-start-close | DONE | shortcuts.rs `escape` -> `BackToModel` in the StartPage context; start_ui.rs | S |
| W08 | Window | Logo opens start page while model stays open | btn-home | DONE | start_ui.rs: the logo opens the start page, the model stays open | S |
| W09 | Window | Boot/loading screen while the first page builds | #boot | DONE | project_ops.rs `boot_overlay`/`boot_tick` | S |
| W10 | Window | Loading steps card while a new model is created | busy.ts app-busy | DONE | project_ops.rs `CreateKind` loading card; start_ui.rs `SharedLoad` steps with a seconds counter | S |
| W11 | Window | Native app menu bar (File, Model, Help) | Electron menu | DONE | main.rs `set_menus` | S |
| W12 | Window | Compact layout under 800 px with tab bar Model/Agent/Parameters/More | compact.ts | DONE | app/compact.rs | M |
| W13 | Window | Multi-window: one model per window, open lock, "open elsewhere" message | openlock.ts | DONE | app.rs `lock()`, soma-core openlock.rs; second window = new process | M |
| W14 | Window | Open a .soma file from the command line / double-click | main.ts args | DONE | app.rs `env::args_os` | S |
| T01 | Top bar | Model menu: New, Open, Open folder, Save as, Recent | btn-doc, menu-doc | DONE | shell.rs menu incl. "From CadQuery script"; project_ops.rs `new_from_cadquery` | S |
| T02 | Top bar | Save-state badge (Unsaved / Saved + time) | save-badge | DONE | shell.rs top_bar | S |
| T03 | Top bar | Project problems warning badge + list | #problems, menu-problems | DONE | project_ops.rs `problems_badge` (tooltip, click opens the list) | S |
| T04 | Top bar | Build pill: state, part count, duration | build-pill | DONE | shell.rs top_bar | S |
| T05 | Top bar | Build pill click opens details menu (error, log, time) | btn-buildinfo, menu-build | DONE | shell.rs build pill with its details menu; project_ops.rs | M |
| T06 | Top bar | Cancel build / Build now buttons in pill | btn-cancel, btn-buildnow | DONE | soma-core buildrun.rs cancellable run; project_ops.rs Cancel; the pill's Cancel / Build now | S |
| T07 | Top bar | Auto build toggle and auto build on source change | btn-auto | DONE | toggle + `poll_sources` debounce; project_ops.rs per-model auto build like the Electron build store | S |
| T08 | Top bar | Build time limit applied | settings build.timeLimit | DONE | app.rs `build()` reads timeLimit | S |
| T09 | Top bar | Import button (picker, to inputs/) | btn-import | DONE | import.rs `import_clicked` | M |
| T10 | Top bar | Save button (snapshot + .soma) | btn-save | DONE | app.rs `save_model_clicked` | M |
| T11 | Top bar | Ctrl/Cmd S saves the model (in code: file + build) | main.ts:1633 | DONE | shortcuts.rs `save_command`: in the editor it saves the file and builds, else it saves the `.soma` | S |
| T12 | Top bar | Ctrl Shift S = Save as | main.ts:1633 | DONE | shortcuts.rs `secondary-shift-s` -> `SaveModelAs` | S |
| T13 | Top bar | Ctrl O / Ctrl N / Ctrl B | main.ts | DONE | main.rs bindings | S |
| S01 | Start page | New model (template, skills, first build, history) | btn-start | DONE | app.rs `new_model` | M |
| S02 | Start page | New from CadQuery script (.py import, original kept in inputs/) | doNewFromCadQuery, project:createFromCadQuery | DONE | project_ops.rs `new_from_cadquery`; soma-core cqio.rs (`soma cadquery import`, the original kept in inputs/) | M |
| S03 | Start page | Open .soma / ZIP | btn-start-open | DONE | app.rs `open_file_dialog` | S |
| S04 | Start page | Open folder | start-open-folder | DONE | project_ops.rs `open_folder_flow` (entry question, `folders::plan_folder`, Cancel); folders.rs AGENTS.md/.gitignore | M |
| S05 | Start page | Recent list newest first, open on click | cards | DONE | shell.rs `start_page` | S |
| S06 | Start page | Recent filter field | start-filter | DONE | start_ui.rs filter field (`matches_filter`) | S |
| S07 | Start page | Remove model from list (bin), discard untouched new models | cards bin | DONE | start_ui.rs bin; project_ops.rs `is_untouched`/`discard_workspace` with the question | S |
| S08 | Start page | Card badges: Open, never saved, Folder, folder missing | cards | DONE | start_ui.rs badges: Folder, never saved, missing, Open | S |
| S09 | Start page | Recent thumbnails | project:thumb | DONE | start_ui.rs thumbnails (`gpui::img` of the workspace thumbnails) | M |
| S10 | Start page | Agents strip (installed agents found) | agent-strip | DONE | start_ui.rs agents strip (`detect_agents`) | S |
| S11 | Start page | Update label next to version; Settings check toggle | start-update | DONE | start_ui.rs update label; the check runs on start when the setting allows it | S |
| S12 | Start page | Tutorial card: Start tutorial, Watch video, hide | tutorial card | DONE | start_ui.rs tutorial card with Watch video | S |
| S13 | Start page | Two large cards when no models exist | cards | DONE | start_ui.rs `sp-empty-new`/`sp-empty-open` | S |
| S14 | Start page | Help and Settings buttons on start page | btn-start-help | DONE | start_ui.rs Help and Settings on the start page | S |
| A01 | Agent | Agent area tabs (SOMA AI + terminals) | terminals.ts | DONE | agent_tabs.rs tab strip, wired from shell.rs | L |
| A02 | Agent | + menu: SOMA AI, Start agent, Empty terminal | btn-term-add, menu-agents | DONE | agent_tabs.rs + menu: SOMA AI, a found agent, an empty terminal | M |
| A03 | Agent | Start a found agent (Claude Code, OpenCode, Codex, Gemini) in a terminal | agents.ts | DONE | agent_tabs.rs `KNOWN_AGENTS`/`detect_agents`; the agent starts as a command in its terminal | M |
| A04 | Agent | Copy path for agent app | project:copyPath | DONE | agent_tabs.rs: the model folder to the clipboard (self test A04) | S |
| A05 | Agent | Tabs when a model opens (up to three, own command) | settings open.tabs | DONE | agent_tabs.rs: the `open.tabs` of the settings open when a model opens | M |
| A06 | Agent | Terminal: PTY in model folder, project env for pip | terminals.ts | DONE | agent_tabs.rs Terminal (resize, scroll history, selection, paste) on terminal.rs | M |
| A07 | Agent | Terminal key handling (not hijacked by app shortcuts) | main.ts | DONE | app.rs on_key_down for terminal | S |
| A08 | Agent | Send to agent reaches terminal agent and clipboard | insertToAgent | DONE | agent_x.rs/agent_tabs.rs `insert_to_agent`: terminal and clipboard (app.rs: one route) | S |
| A09 | Agent | Status dot on agent tab (grey/green/orange/yellow) | terminals.ts | DONE | agent_tabs.rs `ai_state`: the tab carries the running and question states | S |
| A10 | Agent | Agent area opens when SOMA AI starts working or asks | chat.ts | PARTIAL | the column is open by default and reopens on insert or markup; it does not open by itself when SOMA AI starts or asks | S |
| A11 | Agent | Drag a file from Files into a terminal to name it | terminals.ts | DONE | agent_tabs.rs `DraggedFile`/`DragGhost` `on_drop` | M |
| AI01 | SOMA AI | Chat with streaming text, markdown | chat.ts | DONE | agent.rs `conversation`, chat.rs | M |
| AI02 | SOMA AI | Tool steps with state (running/done/failed) | chat.ts | DONE | soma-core chatview.rs: `merge_steps`/`StepGroup` (one row with a count), Details, Show changes | M |
| AI03 | SOMA AI | Earlier conversations list, search, continue | chat sessions | DONE | agent.rs session menu: earlier conversations, switch, continue | S |
| AI04 | SOMA AI | New conversation | chat.ts | DONE | agent.rs header button | S |
| AI05 | SOMA AI | Model menu with search and recommended first | aiparts.ts | PARTIAL | the model menu has the search field; no recommended-first grouping (somaai.rs `models()` keeps pi's order) | S |
| AI06 | SOMA AI | Effort chip | aiparts.ts | DONE | composer.rs | S |
| AI07 | SOMA AI | Add picture via file dialog | chat.ts | DONE | composer.rs `ai-attach` | S |
| AI08 | SOMA AI | Paste or drop a picture into chat | chat.ts | DONE | agent_x.rs: pictures pasted or dropped into the chat | M |
| AI09 | SOMA AI | Stop button / Esc stops SOMA AI | chat.ts | DONE | agent.rs `agent_stop`: the stop button and Escape | S |
| AI10 | SOMA AI | Type while working (queued) | chat.ts | DONE | agent_x.rs: typing while working queues the message with a working indicator | S |
| AI11 | SOMA AI | Working indicator with elapsed time, "Worked for" | chat.ts | DONE | agent_x.rs: the working indicator with the elapsed time | S |
| AI12 | SOMA AI | Permission prompts (Allow / Allow until close / Don't allow) | permission extension | DONE | agent_x.rs permission cards; soma-core somaai.rs policy | S |
| AI13 | SOMA AI | Questions: all at once, free text, Send answers, Skip | chat.ts | DONE | chatview.rs ask_user cards with free text, Send answers, Skip | M |
| AI14 | SOMA AI | Sign-in gate in chat tab, risk note with "Got it" | chat.ts | DONE | agent_x.rs: the sign-in gate and the risk note before the first message | M |
| AI15 | SOMA AI | "Start SOMA AI again" after a crash | chat.ts | DONE | agent_x.rs: the crash card with "Start SOMA AI again" | S |
| AI16 | SOMA AI | Sign-in with ChatGPT / GitHub Copilot, sign out | aisettings.ts | DONE | soma-core somaai_signin.rs and aisettings.rs; the browser flow needs Node and the pi package and was verified with fake helpers only (I-029) | M |
| AI17 | SOMA AI | API keys per provider, Get a key link | aisettings.ts | DONE | aisettings.rs | S |
| AI18 | SOMA AI | Default model and effort for new conversations | aisettings.ts | DONE | aisettings.rs, composer.rs | S |
| AI19 | SOMA AI | Usage (tokens, cost) of the open conversation | aisettings.ts ai:runTimes | DONE | chatview.rs `usage_line` and agent_x.rs: tokens and cost of the open conversation | S |
| AI20 | SOMA AI | Ask before opening websites switch | aisettings.ts | DONE | aisettings.rs / app.rs flag `askWeb` | S |
| AI21 | SOMA AI | Web fetch, part library, ask_user extension | resources/somaai | DONE | soma-core somaai_ext.rs, pi extension reused | M |
| AI22 | SOMA AI | Every step saved in history; units note in prompt | somaai.ts | DONE | somaai.rs `units_prompt` | S |
| AI23 | SOMA AI | Voice input | voice.ts | OUT OF SCOPE | excluded | - |
| V01 | Viewer | Orbit, pan, zoom, pivot, nav presets | viewer.ts | DONE | rust/viewer/src/main.ts imports Viewer; navigation message in viewer.rs | M |
| V02 | Viewer | View cube | viewcube.ts | DONE | main.ts `attachCube`, dom.ts #cube | S |
| V03 | Viewer | Fit, default view, axes, Display menu | main.ts | DONE | viewer/src/main.ts, dom.ts | S |
| V04 | Viewer | Structure tree: select, search, eye, transparent, drag across | tree.ts | DONE | main.ts imports StructureTree, dom.ts #tree | M |
| V05 | Viewer | Tree expand/collapse (F3) | main.ts:1621 | DONE | viewer/src/tools2.ts F3; app/src/app/viewer_tools.rs | S |
| V06 | Viewer | Component marks in tree (chain, copy, outdated chip, Update) | tree.ts, main.ts:1018 | DONE | viewer/src/tools2.ts component marks and Update; soma-core treeview.rs | M |
| V07 | Viewer | Part / group / selection context menus (isolate, hide, transparent, zoom, code, agent) | main.ts | DONE | viewer/src/extras.ts | M |
| V08 | Viewer | Keys H, Shift H, I, T, Esc | main.ts:1154 | DONE | extras.ts:378 | S |
| V09 | Viewer | Box select (Alt drag), Shift/Ctrl multi select | viewer.ts | DONE | reused Viewer/tree | S |
| V10 | Viewer | Selection card with face info and code peek | index.html selcard | DONE | extras.ts CARDS_HTML | M |
| V11 | Viewer | Selection card: Code jump | btn-sel-code | DONE | extras.ts + viewer_ext.rs `open_code` | S |
| V12 | Viewer | Selection card: Export this part | btn-sel-export | DONE | viewer/src/tools2.ts "Export this part" (I-038) | S |
| V13 | Viewer | Selection card: Send to agent | btn-sel-agent | DONE | posts insert; `insert_to_agent` reaches the terminal and the clipboard (A08) | S |
| V14 | Viewer | Linked to selection: click part jumps to code | btn-codelink | DONE | viewer/src/extras.ts: the selection links the part to its code line | S |
| V15 | Viewer | Camera kept on rebuild, refit rules | viewer.ts | DONE | reused Viewer | S |
| V16 | Viewer | Viewer settings: mouse presets, invert zoom, projection, display on open, decimals, units | settings.ts | DONE | settings_pages.rs viewer_tab, set_setting -> viewer messages | S |
| V17 | Viewer | Hide/transparent state kept across rebuilds | viewer.ts | DONE | reused | S |
| V18 | Viewer | Build error card (Send to agent, Open code, details) | errcard | DONE | extras.ts + viewer_ext.rs `ext_build_error` | M |
| V19 | Viewer | Webview fails / no WebGL message | gpu:webglFailed | DONE | viewer/src/tools2.ts: the WebGL failure card (I-038) | S |
| TL01 | Tools | Measure (exact, 1 and 2 picks, distance, angle) | measuretool.ts | DONE | extras.ts MeasureTool + viewer_ext.rs `ext_measure` via soma serve | M |
| TL02 | Tools | Section: axes, face-parallel, slider, typed value, flip, look at | sectiontool.ts | DONE | main.ts SectionTool, dom.ts section-card | M |
| TL03 | Tools | Section: arrow keys move plane (Shift/Alt steps) | sectiontool.ts | DONE | in reused SectionTool | S |
| TL04 | Tools | Explode: slider, steps, play, trails, fit, reference parts | explodetool.ts | DONE | main.ts ExplodeTool, dom.ts explode-card | M |
| TL05 | Tools | Explode: send order to agent | btn-explode-agent | DONE | posts insert; the order text reaches the agent through `insert_to_agent` (A08) | S |
| TL06 | Tools | One tool at a time (measure vs explode) | main.ts | DONE | `beforeOn`/stopMeasure in main.ts | S |
| MK01 | Markup | Draw tools, colors, undo, delete, grid, blank, cancel | markup.ts | DONE | main.ts Markup, dom.ts #markup | M |
| MK02 | Markup | Send saves picture to .soma/feedback | fs:saveFeedback | DONE | app.rs MarkupPng -> `save_feedback_image` | S |
| MK03 | Markup | Send puts a note into the agent input and clipboard | main.ts | DONE | app.rs: one route (agent_tabs.rs) puts the note into the agent input and the clipboard | S |
| MK04 | Markup | Markup on a video frame | videoview.ts | MISSING | no markup on a paused video frame (videos.rs and tools2.ts play and step, the markup is not wired to a frame) | L |
| P01 | Parameters | List grouped, sliders/fields, units, ranges | params.ts | DONE | params_panel.rs | M |
| P02 | Parameters | Calculation / unit input (`20 - 2.5`, `1.5 in`) | params.ts | DONE | soma-core units.rs, params_panel.rs | S |
| P03 | Parameters | Reset one / reset all, build on change | params.ts | DONE | params_panel.rs | S |
| P04 | Parameters | Failed value card, orphan values, info, Ask the agent | params.ts | DONE | params_panel.rs | S |
| F01 | Files | File tree with icons, expand, open | filetree.ts | DONE | shell.rs `files_side` | M |
| F02 | Files | Search files | files-filter | DONE | filetree_ops.rs: the search field of the tree | S |
| F03 | Files | Right-click menu: new, rename, show in Explorer, delete | filetree.ts | DONE | filetree_ops.rs: new, rename, show in the file manager, delete to the trash | M |
| F04 | Files | New file / new folder / reveal header buttons | btn-file-new | DONE | filetree_ops.rs: new file and new folder | S |
| F05 | Files | F2 rename, Del to trash | shortcuts.ts | DONE | filetree_ops.rs: F2 renames, Del trashes | S |
| F06 | Files | "Managed by the app" group | filetree.ts | DONE | filetree_ops.rs: the `#managed` group | S |
| F07 | Files | Drop zone and drag-and-drop import into window | dropzone, main.ts | DONE | filetree_ops.rs: drag and drop of files into the window | M |
| F08 | Files | Live refresh of tree and history when an agent changes files | watcher.ts | DONE | filetree_ops.rs: live refresh of tree, history and an open file | M |
| F09 | Files | Open file tabs | code-tabs | DONE | filetree_ops.rs: file tabs with their unsaved text | M |
| F10 | Files | Code editor with Python highlighting, line numbers | code.ts | DONE | app.rs editor `code_editor("python")` | M |
| F11 | Files | Conflict check when the agent changed the file | code.ts, files.ts | DONE | filetree_ops.rs: an open file reloads when the disk changes (live refresh) | S |
| F12 | Files | Edit backups before overwrite | files.ts | DONE | write_project_text backups | S |
| F13 | Files | Markdown shown rendered with Edit toggle | markdown.ts | DONE | app.rs center_panel preview | S |
| F14 | Files | PDF viewer (zoom keys) | pdfview.ts | DONE | filetree_ops.rs routes a PDF to pdf_view.rs (pages, zoom, keys via soma-core `pdfpages`/pypdfium2); wired 2026-12-14, the TreeUi field was missing before | L |
| F15 | Files | DXF viewer | dxfview.ts | DONE | filetree_ops.rs `tree_open_dxf`: a DXF from the tree is drawn by the Drawings view | M |
| F16 | Files | Images in tree open/preview | filetree.ts | DONE | filetree_ops.rs: images open in the preview | M |
| F17 | Files | Video playback over viewer (frame step, mute, volume, time to agent, mark up) | videoview.ts | PARTIAL | videos.rs and viewer/src/tools2.ts: playback with frame step, mute, volume and the time to the agent; markup on a frame is missing (MK04) | L |
| F18 | Files | STEP / FCStd / mesh in viewer with banner and Back to model | fileview.ts, previews.ts | DONE | app.rs `open_file` -> viewer_ext.rs `view_project_file`, banners in extras.ts | M |
| F19 | Files | STEP preview cache and file-change reload | previews.ts | DONE | soma-core previews.rs, viewer_ext.rs | S |
| F20 | Files | Open original in a second window | components:openOriginal | DONE | components_panel.rs `open_original` | S |
| H01 | History | Timeline dots, Now dot, click to preview | versions.ts | DONE | shell.rs `history_strip` | M |
| H02 | History | Preview banner with Back to now and Restore | versions.ts | DONE | extras.ts banner + viewer_ext.rs | S |
| H03 | History | Restore as new version, safety commit | versions:restore | DONE | app.rs `restore_version` | S |
| H04 | History | Cancel / Esc of a long preview load | versions:cancelPreview | DONE | filetree_ops.rs: cancel of a version preview load | S |
| H05 | History | Dot tooltips (date, subject) | versions.ts | DONE | shell.rs: tooltips on the history dots | S |
| H06 | History | Open-folder history (repo commits, no restore) | folders.ts | DONE | soma-core folders.rs: the history of an open folder | S |
| H07 | History | Newer-file-elsewhere prompts (open compare, save replace/backup) | projects.ts | DONE | app.rs Decision enum | M |
| E01 | Export | Scope all parts / one part | main.ts export menu | DONE | import.rs `export_menu` | S |
| E02 | Export | Mesh settings (units, up axis, detail) | exp-mesh | DONE | import.rs | S |
| E03 | Export | Formats STL 3MF AMF STEP IGES BREP GLB GLTF OBJ VRML DXF SVG | build:export | DONE | soma-core export.rs `EXPORT_GROUPS`, import.rs `export_format` | M |
| E04 | Export | As one STEP file (assembly) | build:exportAssembly | DONE | import.rs `exp-asm` | S |
| E05 | Export | Everything as ZIP | project:exportZip | DONE | import.rs `exp-zip`, projects.rs `export_zip` | S |
| E06 | Export | As CadQuery script | project:exportCadQuery | DONE | soma-core cqio.rs; the menu entry in project_ops.rs | M |
| E07 | Export | Replace-existing question, remembered folder | main.ts | DONE | import.rs `ReplaceExport` | S |
| E08 | Export | Export message when a mesh is not closed | export | DONE | soma-core export.rs: the message of `soma export` for a not closed mesh | S |
| I01 | Import | Import files/folders into inputs/ without overwriting | fs:import | DONE | import.rs `import_files` | S |
| I02 | Import | .soma / folder becomes component (linked/copy) or file | main.ts | DONE | import.rs `FilesDialog::InsertModel` | M |
| I03 | Import | FCStd summary after import | main.ts | DONE | import.rs:334 | S |
| C01 | Components | List with states (linked, copy, outdated, missing) | components.ts | DONE | components_panel.rs (panel instead of tree) | M |
| C02 | Components | Update, Update all, changed-copy question | components:update | DONE | panels.rs / app.rs `Decision::UpdateChanged` | S |
| C03 | Components | Unlink, Relink (Find the original) | components:unlink/relink | DONE | components_panel.rs, panels.rs | S |
| C04 | Components | add_part inserted into model script | components.ts | DONE | soma-core components.rs | S |
| AN01 | Analysis | Results list, new dot, Compute on opened .soma | analysispanel.ts | DONE | analysis_panel.rs | M |
| AN02 | Analysis | Report: inputs, parts table, calculation, notes | analysispanel.ts | DONE | analysis_panel.rs, soma-core analysis.rs | M |
| AN03 | Analysis | Result colors, legend, probe, load case toggle | resulttool.ts | DONE | viewer/src/anim.ts rBar, rField, rBcs | M |
| AN04 | Analysis | Deformation scale select | resulttool.ts | DONE | anim.ts rDeform | S |
| AN05 | Analysis | Static shape play cycle | resulttool.ts:342 | DONE | viewer/src/anim.ts: the "Static shape" play cycle (I-038) | S |
| AN06 | Analysis | Color scale menu (auto, min/max, custom range) | menu-scale | DONE | viewer/src/anim.ts: the colour scale menu (Auto, Min-max, Custom in shown units) (I-038) | M |
| AN07 | Analysis | Recalculate, Send to agent, click spot | analysispanel.ts | DONE | analysis_panel.rs; Send to agent through `insert_to_agent` (A08) | S |
| AM01 | Animation | List, build, rebuild, step jump | animpanel.ts | DONE | panels.rs `anim_panel`, anim_panel.rs | M |
| AM02 | Animation | Playback in viewer: parts move, follow camera, loop, texts, speed | animtool.ts | DONE | viewer/src/anim.ts | M |
| AM03 | Animation | Make video (MP4 to renders/) | render:video | MISSING | no video encoder (mediabunny not installed, WebCodecs unverified); the Videos list and playback exist (videos.rs) | L |
| AM04 | Animation | Videos list by folder, context menu (play, rename, delete, reveal) | animpanel.ts | DONE | videos.rs: the Videos list with play, rename, show in file manager, trash (I-038) | M |
| AM05 | Animation | Space plays/pauses | anim.ts | DONE | viewer/src/anim.ts:187 | S |
| D01 | Drawings | Document of all sheets with build/refresh | drawings.ts | DONE | drawings_view.rs / drawings_ext.rs: One sheet / All sheets stacked (I-038) | M |
| D02 | Drawings | Sheet picture | pdfview/pdf.js | PARTIAL | the sheet paints from its DXF and falls back to its PNG; the PDF itself is not rendered (pdf_view.rs / soma-core pdfpages.rs could do it in the app) | L |
| D03 | Drawings | Sheet facts, views, dimensions, warnings (click opens line) | drawings.ts | DONE | drawings_ext.rs: facts, views, dimensions, warnings that jump to the code (I-038) | S |
| D04 | Drawings | Hover/click view or dimension links to 3D, code (drawlink) | drawlink.ts | DONE | drawings_ext.rs: a view or dimension click shows it in 3D (I-038, `DrawingLink`) | L |
| D05 | Drawings | Export PDF/DXF all or per sheet | drawings:export | DONE | drawings_view.rs chips | S |
| D06 | Drawings | Single/all page switch, page previews, fit width | drawings.ts | DONE | drawings_ext.rs: the one/all sheet switch and fit width (I-038) | M |
| D07 | Drawings | Quote text to agent | drawings.ts | DONE | drawings_ext.rs: "Send to agent" for a sheet or an item (I-038) | S |
| D08 | Drawings | "Has not been built yet" note and Build | drawings.ts | DONE | drawings_view.rs | S |
| SK01 | Skills | Per-model levels Off/On demand/Always | skills.ts | DONE | skills_panel.rs | M |
| SK02 | Skills | Skill settings, reset, copy note, warnings | skills.ts | DONE | skills_panel.rs `configure_skill` | M |
| SK03 | Skills | Take over current version | skills:takeOver | DONE | skills_panel.rs `take_over_skill` | S |
| SK04 | Skills | Default level for new models | skills:setDefault | DONE | skills_lib.rs: `set_skill_default` wired | S |
| SK05 | Skills | Own skills editor in Settings > Skills (create, edit, import, remove, check) | skilllibrary.ts, settings.ts | DONE | skills_lib.rs: the editor in Settings > Skills (create, edit, import, check, reset, delete) | L |
| SK06 | Skills | Skill copies updated on open, backups | workspace.ts | DONE | soma-core workspace.rs `update_project_skills` | S |
| ST01 | Settings | General: start page flags, build limit | settings.ts | DONE | settings_pages.rs general_tab | S |
| ST02 | Settings | Viewer tab | settings.ts | DONE | settings_pages.rs viewer_tab | S |
| ST03 | Settings | SOMA AI tab | aisettings.ts | DONE | aisettings.rs (sign-ins, keys, defaults, askWeb); the usage line in agent_x.rs | M |
| ST04 | Settings | Shortcuts tab | shortcuts.ts | DONE | settings_pages.rs shortcuts_tab | S |
| ST05 | Settings | Storage sizes, clear preview cache | storage:* | DONE | settings_pages.rs storage_tab | S |
| ST06 | Settings | About: versions, agents found, folders, Copy system info | about.ts | DONE | settings_pages.rs about_tab | S |
| ST07 | Settings | External agents switch and setup snippets | settings.ts | DONE | settings_pages.rs, external_bridge.rs | S |
| ST08 | Settings | settings.json validation, backup of bad file | settings.ts | DONE | soma-core settings.rs | S |
| H10 | Help | Help page: sections nav, guide, pictures | help.ts | DONE | panels.rs `help_panel`, help_images.rs | M |
| H11 | Help | Start tutorial / Watch video buttons at top of Help | help.ts | DONE | panels.rs `help_panel`: the buttons call `start_tutorial` and open `TUTORIAL_VIDEO` (wired 2026-12-14, I-040) | S |
| TR01 | Tour | Guided tour with frame and Done ticks | tutorial.ts | PARTIAL | tour.rs: the frame and the Done ticks work; no dimming, Escape does not end it, 9 of the 12 steps (I-030) | M |
| TR02 | Tour | Tour opens an example model "Tutorial" | tutorial.ts | DONE | project_ops.rs `CreateKind::Tutorial`: the "Tutorial" example model, then the tour | S |
| X01 | CLI/bridge | Connection service, bridge file | bridge.ts | DONE | somaai_external.rs, external_bridge.rs | M |
| X02 | CLI/bridge | status route | external.ts | DONE | handle_external | S |
| X03 | CLI/bridge | open route (new window) | external.ts | DONE | `new_window` spawns exe for .soma | S |
| X04 | CLI/bridge | open route for a folder | external.ts | DONE | somaai_external.rs "open" for a file and a folder; external_cmds.rs `spawn_args` | S |
| X05 | CLI/bridge | new route (create model) | external.ts | DONE | somaai_external.rs "new" route with `--soma-new=` | M |
| X06 | CLI/bridge | show route brings the window forward | external.ts | DONE | somaai_external.rs "show": shows and raises the window | S |
| X07 | CLI/bridge | save route | external.ts | DONE | somaai_external.rs "save" route (the reply carries `zipPath`) | S |
| X08 | CLI/bridge | screenshot route | external.ts | PARTIAL | the screenshot is the 3D view snapshot with a `note`; no GPUI window capture (I-039) | M |
| X09 | CLI/bridge | install packages route | mcp.py tool_install_packages | DONE | not a bridge route in Electron either; pip runs through `soma mcp`/`soma app install` in Python (I-039) | S |
| X10 | CLI/bridge | render route / `soma render` stills | render.ts | DONE | render_job.rs, viewer render.ts | L |
| X11 | CLI/bridge | render video | render.ts | MISSING | soma-core render.rs refuses a video (needs an encoder in the viewer; I-031) | L |
| X12 | CLI/bridge | Headless windows (`--soma-headless`), idle close after 15 min | external.ts | DONE | external_cmds.rs `--soma-headless`, idle close (`SOMA_HEADLESS_IDLE_S`) | L |
| X13 | CLI/bridge | Note in window that an external agent is working | main.ts | DONE | external_cmds.rs `note_text`/`NoteThrottle`, throttled once a minute | S |
| X14 | CLI/bridge | Build cancel, packages env (E67) | packages.ts | DONE | soma-core packages.rs, app.rs build ensure_env | S |
| X15 | CLI/bridge | Update check logic | updates.ts | DONE | soma-core updates.rs | S |
