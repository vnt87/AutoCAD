# Feature parity audit: Rust/GPUI port vs Electron app

Static read of the code, nothing was run. DONE only when a Rust code path exists and is wired to the UI; logic that lives only in
`soma-core` without a caller under `rust/app/src` counts as MISSING. Viewer tools reused from the Electron renderer modules
(`rust/viewer/src/main.ts`, `extras.ts`, `dom.ts`) count as DONE. Voice input is out of scope (AI23, not scored).
Effort: S = a button, binding or wiring of existing core; M = new UI plus some logic; L = new subsystem.

Totals (202 scored rows): DONE 100, PARTIAL 37, MISSING 65. Weighted score (PARTIAL = 0.5): 118.5 / 202 = 58.7 percent.

| id | area | feature | Electron source | status | Rust evidence / what is missing | effort |
| --- | --- | --- | --- | --- | --- | --- |
| W01 | Window | Layout: top bar, rail, side panel, code column, viewer, history strip, agent column | index.html, style.css | DONE | app/src/app/shell.rs `body()` | M |
| W02 | Window | Column toggle buttons (sidebar, code, agent) | main.ts btn-lay-* | DONE | shell.rs `top_bar` toggles | S |
| W03 | Window | Ctrl 1 / 2 / 3 toggle sidebar, code, agent | main.ts:1629 | MISSING | main.rs binds only s, shift-s, o, n, comma, b, q | S |
| W04 | Window | F1 opens/closes Help | main.ts:345 | MISSING | no F1 binding; Help only via rail or Help menu | S |
| W05 | Window | F3 expands/collapses structure tree | main.ts:1621 | MISSING | no F3 in viewer/src or app | S |
| W06 | Window | Rail with three groups and "new result" dots on Analysis/Animation/Drawings | index.html nav#rail | PARTIAL | rail in shell.rs; new-dot only for analysis list (analysis_panel.rs `seen`), none on rail icons | S |
| W07 | Window | Esc on start page returns to the open model; "Back to the model" button | main.ts:2204, btn-start-close | MISSING | logo click calls `close_model` (kills terminal, drops model) | S |
| W08 | Window | Logo opens start page while model stays open | btn-home | PARTIAL | shell.rs home button closes the model instead | S |
| W09 | Window | Boot/loading screen while the first page builds | #boot | MISSING | none | S |
| W10 | Window | Loading steps card while a new model is created | busy.ts app-busy | MISSING | `create_project` step callback is `|_| {}` in app.rs `new_model` | S |
| W11 | Window | Native app menu bar (File, Model, Help) | Electron menu | DONE | main.rs `set_menus` | S |
| W12 | Window | Compact layout under 800 px with tab bar Model/Agent/Parameters/More | compact.ts | DONE | app/compact.rs | M |
| W13 | Window | Multi-window: one model per window, open lock, "open elsewhere" message | openlock.ts | DONE | app.rs `lock()`, soma-core openlock.rs; second window = new process | M |
| W14 | Window | Open a .soma file from the command line / double-click | main.ts args | DONE | app.rs:263 `env::args_os` | S |
| T01 | Top bar | Model menu: New, Open, Open folder, Save as, Recent | btn-doc, menu-doc | PARTIAL | shell.rs menu_overlay Doc; no "From CadQuery script" entry | S |
| T02 | Top bar | Save-state badge (Unsaved / Saved + time) | save-badge | DONE | shell.rs top_bar | S |
| T03 | Top bar | Project problems warning badge + list | #problems, menu-problems | PARTIAL | `inspect_project` result only shown once as a status message on open (app.rs:1333) | S |
| T04 | Top bar | Build pill: state, part count, duration | build-pill | DONE | shell.rs top_bar | S |
| T05 | Top bar | Build pill click opens details menu (error, log, time) | btn-buildinfo, menu-build | MISSING | click just runs `build` | M |
| T06 | Top bar | Cancel build / Build now buttons in pill | btn-cancel, btn-buildnow | MISSING | no cancel path in `build()` | S |
| T07 | Top bar | Auto build toggle and auto build on source change | btn-auto | PARTIAL | toggle + debounce poll (app.rs poll_sources); not persisted per model | S |
| T08 | Top bar | Build time limit applied | settings build.timeLimit | DONE | app.rs `build()` reads timeLimit | S |
| T09 | Top bar | Import button (picker, to inputs/) | btn-import | DONE | import.rs `import_clicked` | M |
| T10 | Top bar | Save button (snapshot + .soma) | btn-save | DONE | app.rs `save_model_clicked` | M |
| T11 | Top bar | Ctrl/Cmd S saves the model (in code: file + build) | main.ts:1633 | PARTIAL | secondary-s runs `SaveFile` (file only, snapshot, no build, never the .soma) | S |
| T12 | Top bar | Ctrl Shift S = Save as | main.ts:1633 | PARTIAL | secondary-shift-s is bound to `SaveModel`, not save-as | S |
| T13 | Top bar | Ctrl O / Ctrl N / Ctrl B | main.ts | DONE | main.rs bindings | S |
| S01 | Start page | New model (template, skills, first build, history) | btn-start | DONE | app.rs `new_model` | M |
| S02 | Start page | New from CadQuery script (.py import, original kept in inputs/) | doNewFromCadQuery, project:createFromCadQuery | MISSING | `create_project` `prepare` hook is `|_,_| Ok(())`; no dialog | M |
| S03 | Start page | Open .soma / ZIP | btn-start-open | DONE | app.rs `open_file_dialog` | S |
| S04 | Start page | Open folder | start-open-folder | PARTIAL | app.rs `open_folder` registers the folder only: no entry-point choice, no create/change plan with Cancel, no AGENTS.md/CLAUDE.md section, no .gitignore (comment at app.rs:925) | M |
| S05 | Start page | Recent list newest first, open on click | cards | DONE | shell.rs `start_page` | S |
| S06 | Start page | Recent filter field | start-filter | MISSING | none | S |
| S07 | Start page | Remove model from list (bin), discard untouched new models | cards bin | MISSING | core `forget_project`/`discard_workspace`/`is_untouched` have no caller in app/src | S |
| S08 | Start page | Card badges: Open, never saved, Folder, folder missing | cards | PARTIAL | only "missing" shown | S |
| S09 | Start page | Recent thumbnails | project:thumb | MISSING | none in app | M |
| S10 | Start page | Agents strip (installed agents found) | agent-strip | MISSING | detect_agents only used in Settings > About | S |
| S11 | Start page | Update label next to version; Settings check toggle | start-update | PARTIAL | check runs only on "Check now" (settings_pages.rs, app.rs `check_updates`) and shows a status message; no pill, no automatic check | S |
| S12 | Start page | Tutorial card: Start tutorial, Watch video, hide | tutorial card | PARTIAL | app.rs `tutorial_card`: Start tour + Got it; no Watch video | S |
| S13 | Start page | Two large cards when no models exist | cards | MISSING | none | S |
| S14 | Start page | Help and Settings buttons on start page | btn-start-help | MISSING | `body()` without model draws only the top bar and start page; no rail | S |
| A01 | Agent | Agent area tabs (SOMA AI + terminals) | terminals.ts | MISSING | single SOMA AI column; one terminal under the editor | L |
| A02 | Agent | + menu: SOMA AI, Start agent, Empty terminal | btn-term-add, menu-agents | MISSING | one "Open terminal" button (app.rs center_panel) | M |
| A03 | Agent | Start a found agent (Claude Code, OpenCode, Codex, Gemini) in a terminal | agents.ts | MISSING | core agents.rs detection only | M |
| A04 | Agent | Copy path for agent app | project:copyPath | MISSING | none | S |
| A05 | Agent | Tabs when a model opens (up to three, own command) | settings open.tabs | PARTIAL | edited in settings_pages.rs, never read when a model opens | M |
| A06 | Agent | Terminal: PTY in model folder, project env for pip | terminals.ts | PARTIAL | terminal.rs fixed 110x14, no resize, no scrollback, no selection/paste checked | M |
| A07 | Agent | Terminal key handling (not hijacked by app shortcuts) | main.ts | DONE | app.rs on_key_down for terminal | S |
| A08 | Agent | Send to agent reaches terminal agent and clipboard | insertToAgent | PARTIAL | `pending_insert` fills only the SOMA AI input; no clipboard copy, no terminal target | S |
| A09 | Agent | Status dot on agent tab (grey/green/orange/yellow) | terminals.ts | MISSING | no tab | S |
| A10 | Agent | Agent area opens when SOMA AI starts working or asks | chat.ts | MISSING | not found | S |
| A11 | Agent | Drag a file from Files into a terminal to name it | terminals.ts | MISSING | no drag and drop anywhere in app/src | M |
| AI01 | SOMA AI | Chat with streaming text, markdown | chat.ts | DONE | agent.rs `conversation`, chat.rs | M |
| AI02 | SOMA AI | Tool steps with state (running/done/failed) | chat.ts | PARTIAL | one row per tool, no grouping with counts, no Details, no Show changes diff | M |
| AI03 | SOMA AI | Earlier conversations list, search, continue | chat sessions | PARTIAL | agent.rs session menu; no search | S |
| AI04 | SOMA AI | New conversation | chat.ts | DONE | agent.rs header button | S |
| AI05 | SOMA AI | Model menu with search and recommended first | aiparts.ts | PARTIAL | agent.rs `model-menu` list; no search, no recommended grouping | S |
| AI06 | SOMA AI | Effort chip | aiparts.ts | DONE | composer.rs | S |
| AI07 | SOMA AI | Add picture via file dialog | chat.ts | DONE | composer.rs `ai-attach` | S |
| AI08 | SOMA AI | Paste or drop a picture into chat | chat.ts | MISSING | composer.rs header comment: paste not done; no drop | M |
| AI09 | SOMA AI | Stop button / Esc stops SOMA AI | chat.ts | MISSING | no abort/stop in agent.rs or app.rs | S |
| AI10 | SOMA AI | Type while working (queued) | chat.ts | PARTIAL | send path exists; no working indicator or queue note | S |
| AI11 | SOMA AI | Working indicator with elapsed time, "Worked for" | chat.ts | PARTIAL | static "Working ..." label (agent.rs) | S |
| AI12 | SOMA AI | Permission prompts (Allow / Allow until close / Don't allow) | permission extension | PARTIAL | arrive as `Question` buttons from pi select/confirm; labels unverified; core policy in somaai.rs | S |
| AI13 | SOMA AI | Questions: all at once, free text, Send answers, Skip | chat.ts | PARTIAL | single-choice buttons only; free text auto-cancelled (chat.rs `auto_cancel`) | M |
| AI14 | SOMA AI | Sign-in gate in chat tab, risk note with "Got it" | chat.ts | MISSING | no gate; only a notice when pi cannot start | M |
| AI15 | SOMA AI | "Start SOMA AI again" after a crash | chat.ts | MISSING | not found | S |
| AI16 | SOMA AI | Sign-in with ChatGPT / GitHub Copilot, sign out | aisettings.ts | PARTIAL | aisettings.rs flow built; browser flow never run (ISSUES I-029) | M |
| AI17 | SOMA AI | API keys per provider, Get a key link | aisettings.ts | DONE | aisettings.rs | S |
| AI18 | SOMA AI | Default model and effort for new conversations | aisettings.ts | DONE | aisettings.rs, composer.rs | S |
| AI19 | SOMA AI | Usage (tokens, cost) of the open conversation | aisettings.ts ai:runTimes | MISSING | none in app/src | S |
| AI20 | SOMA AI | Ask before opening websites switch | aisettings.ts | DONE | aisettings.rs / app.rs flag `askWeb` | S |
| AI21 | SOMA AI | Web fetch, part library, ask_user extension | resources/somaai | DONE | soma-core somaai_ext.rs, pi extension reused | M |
| AI22 | SOMA AI | Every step saved in history; units note in prompt | somaai.ts | DONE | somaai.rs `units_prompt` | S |
| AI23 | SOMA AI | Voice input | voice.ts | OUT OF SCOPE | excluded | - |
| V01 | Viewer | Orbit, pan, zoom, pivot, nav presets | viewer.ts | DONE | rust/viewer/src/main.ts imports Viewer; navigation message in viewer.rs | M |
| V02 | Viewer | View cube | viewcube.ts | DONE | main.ts `attachCube`, dom.ts #cube | S |
| V03 | Viewer | Fit, default view, axes, Display menu | main.ts | DONE | viewer/src/main.ts, dom.ts | S |
| V04 | Viewer | Structure tree: select, search, eye, transparent, drag across | tree.ts | DONE | main.ts imports StructureTree, dom.ts #tree | M |
| V05 | Viewer | Tree expand/collapse (F3) | main.ts:1621 | MISSING | no F3 handler | S |
| V06 | Viewer | Component marks in tree (chain, copy, outdated chip, Update) | tree.ts, main.ts:1018 | MISSING | no component data passed to the tree (rg component in viewer/src: none); only separate Components panel | M |
| V07 | Viewer | Part / group / selection context menus (isolate, hide, transparent, zoom, code, agent) | main.ts | DONE | viewer/src/extras.ts | M |
| V08 | Viewer | Keys H, Shift H, I, T, Esc | main.ts:1154 | DONE | extras.ts:378 | S |
| V09 | Viewer | Box select (Alt drag), Shift/Ctrl multi select | viewer.ts | DONE | reused Viewer/tree | S |
| V10 | Viewer | Selection card with face info and code peek | index.html selcard | DONE | extras.ts CARDS_HTML | M |
| V11 | Viewer | Selection card: Code jump | btn-sel-code | DONE | extras.ts + viewer_ext.rs `open_code` | S |
| V12 | Viewer | Selection card: Export this part | btn-sel-export | PARTIAL | button hard-disabled in extras.ts; Export menu has part chips (import.rs `export_part`) | S |
| V13 | Viewer | Selection card: Send to agent | btn-sel-agent | PARTIAL | posts `insert`; fills SOMA AI input only (see A08) | S |
| V14 | Viewer | Linked to selection: click part jumps to code | btn-codelink | MISSING | no toggle; code opens only from card | S |
| V15 | Viewer | Camera kept on rebuild, refit rules | viewer.ts | DONE | reused Viewer | S |
| V16 | Viewer | Viewer settings: mouse presets, invert zoom, projection, display on open, decimals, units | settings.ts | DONE | settings_pages.rs viewer_tab, set_setting -> viewer messages | S |
| V17 | Viewer | Hide/transparent state kept across rebuilds | viewer.ts | DONE | reused | S |
| V18 | Viewer | Build error card (Send to agent, Open code, details) | errcard | DONE | extras.ts + viewer_ext.rs `ext_build_error` | M |
| V19 | Viewer | Webview fails / no WebGL message | gpu:webglFailed | PARTIAL | message only when the webview cannot start | S |
| TL01 | Tools | Measure (exact, 1 and 2 picks, distance, angle) | measuretool.ts | DONE | extras.ts MeasureTool + viewer_ext.rs `ext_measure` via soma serve | M |
| TL02 | Tools | Section: axes, face-parallel, slider, typed value, flip, look at | sectiontool.ts | DONE | main.ts SectionTool, dom.ts section-card | M |
| TL03 | Tools | Section: arrow keys move plane (Shift/Alt steps) | sectiontool.ts | DONE | in reused SectionTool | S |
| TL04 | Tools | Explode: slider, steps, play, trails, fit, reference parts | explodetool.ts | DONE | main.ts ExplodeTool, dom.ts explode-card | M |
| TL05 | Tools | Explode: send order to agent | btn-explode-agent | PARTIAL | posts `insert` (see A08) | S |
| TL06 | Tools | One tool at a time (measure vs explode) | main.ts | DONE | `beforeOn`/stopMeasure in main.ts | S |
| MK01 | Markup | Draw tools, colors, undo, delete, grid, blank, cancel | markup.ts | DONE | main.ts Markup, dom.ts #markup | M |
| MK02 | Markup | Send saves picture to .soma/feedback | fs:saveFeedback | DONE | app.rs MarkupPng -> `save_feedback_image` | S |
| MK03 | Markup | Send puts a note into the agent input and clipboard | main.ts | PARTIAL | status text says "give it from the file tree"; no insert | S |
| MK04 | Markup | Markup on a video frame | videoview.ts | MISSING | no video view | L |
| P01 | Parameters | List grouped, sliders/fields, units, ranges | params.ts | DONE | params_panel.rs | M |
| P02 | Parameters | Calculation / unit input (`20 - 2.5`, `1.5 in`) | params.ts | DONE | soma-core units.rs, params_panel.rs | S |
| P03 | Parameters | Reset one / reset all, build on change | params.ts | DONE | params_panel.rs | S |
| P04 | Parameters | Failed value card, orphan values, info, Ask the agent | params.ts | DONE | params_panel.rs | S |
| F01 | Files | File tree with icons, expand, open | filetree.ts | DONE | shell.rs `files_side` | M |
| F02 | Files | Search files | files-filter | MISSING | none | S |
| F03 | Files | Right-click menu: new, rename, show in Explorer, delete | filetree.ts | MISSING | core `create_entry`/`rename_entry`/`trash_entry` have no caller in app/src | M |
| F04 | Files | New file / new folder / reveal header buttons | btn-file-new | MISSING | header has only a components button | S |
| F05 | Files | F2 rename, Del to trash | shortcuts.ts | MISSING | no key handling | S |
| F06 | Files | "Managed by the app" group | filetree.ts | MISSING | flat list | S |
| F07 | Files | Drop zone and drag-and-drop import into window | dropzone, main.ts | MISSING | no on_drop anywhere | M |
| F08 | Files | Live refresh of tree and history when an agent changes files | watcher.ts | MISSING | tree and versions re-read only after app actions (app.rs:432,1408,2097) | M |
| F09 | Files | Open file tabs | code-tabs | MISSING | single editor, no tabs | M |
| F10 | Files | Code editor with Python highlighting, line numbers | code.ts | DONE | app.rs editor `code_editor("python")` | M |
| F11 | Files | Conflict check when the agent changed the file | code.ts, files.ts | PARTIAL | save refuses with a status message; no banner, no reload offer, no live reload | S |
| F12 | Files | Edit backups before overwrite | files.ts | DONE | write_project_text backups | S |
| F13 | Files | Markdown shown rendered with Edit toggle | markdown.ts | DONE | app.rs center_panel preview | S |
| F14 | Files | PDF viewer (zoom keys) | pdfview.ts | MISSING | pdf opens as "not a text file" | L |
| F15 | Files | DXF viewer | dxfview.ts | PARTIAL | only inside Drawings view (drawings_view.rs); a .dxf from the tree opens as text | M |
| F16 | Files | Images in tree open/preview | filetree.ts | MISSING | not text error | M |
| F17 | Files | Video playback over viewer (frame step, mute, volume, time to agent, mark up) | videoview.ts | MISSING | none | L |
| F18 | Files | STEP / FCStd / mesh in viewer with banner and Back to model | fileview.ts, previews.ts | DONE | app.rs `open_file` -> viewer_ext.rs `view_project_file`, banners in extras.ts | M |
| F19 | Files | STEP preview cache and file-change reload | previews.ts | DONE | soma-core previews.rs, viewer_ext.rs | S |
| F20 | Files | Open original in a second window | components:openOriginal | DONE | components_panel.rs `open_original` | S |
| H01 | History | Timeline dots, Now dot, click to preview | versions.ts | DONE | shell.rs `history_strip` | M |
| H02 | History | Preview banner with Back to now and Restore | versions.ts | DONE | extras.ts banner + viewer_ext.rs | S |
| H03 | History | Restore as new version, safety commit | versions:restore | DONE | app.rs `restore_version` | S |
| H04 | History | Cancel / Esc of a long preview load | versions:cancelPreview | MISSING | viewer_ext.rs only ignores a "cancelled" result; no cancel op posted by the busy card | S |
| H05 | History | Dot tooltips (date, subject) | versions.ts | MISSING | none | S |
| H06 | History | Open-folder history (repo commits, no restore) | folders.ts | PARTIAL | git log shown; restore guard unverified | S |
| H07 | History | Newer-file-elsewhere prompts (open compare, save replace/backup) | projects.ts | DONE | app.rs Decision enum | M |
| E01 | Export | Scope all parts / one part | main.ts export menu | DONE | import.rs `export_menu` | S |
| E02 | Export | Mesh settings (units, up axis, detail) | exp-mesh | DONE | import.rs | S |
| E03 | Export | Formats STL 3MF AMF STEP IGES BREP GLB GLTF OBJ VRML DXF SVG | build:export | DONE | soma-core export.rs `EXPORT_GROUPS`, import.rs `export_format` | M |
| E04 | Export | As one STEP file (assembly) | build:exportAssembly | DONE | import.rs `exp-asm` | S |
| E05 | Export | Everything as ZIP | project:exportZip | DONE | import.rs `exp-zip`, projects.rs `export_zip` | S |
| E06 | Export | As CadQuery script | project:exportCadQuery | MISSING | no entry in menu or core | M |
| E07 | Export | Replace-existing question, remembered folder | main.ts | DONE | import.rs `ReplaceExport` | S |
| E08 | Export | Export message when a mesh is not closed | export | PARTIAL | message text from soma; unverified | S |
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
| AN05 | Analysis | Static shape play cycle | resulttool.ts:342 | MISSING | no play button/cycle in anim.ts | S |
| AN06 | Analysis | Color scale menu (auto, min/max, custom range) | menu-scale | MISSING | anim.ts has no range menu | M |
| AN07 | Analysis | Recalculate, Send to agent, click spot | analysispanel.ts | PARTIAL | Recalculate/spot done (analysis_panel.rs); Send to agent via A08 limit | S |
| AM01 | Animation | List, build, rebuild, step jump | animpanel.ts | DONE | panels.rs `anim_panel`, anim_panel.rs | M |
| AM02 | Animation | Playback in viewer: parts move, follow camera, loop, texts, speed | animtool.ts | DONE | viewer/src/anim.ts | M |
| AM03 | Animation | Make video (MP4 to renders/) | render:video | MISSING | anim_panel.rs header: not ported (I-027) | L |
| AM04 | Animation | Videos list by folder, context menu (play, rename, delete, reveal) | animpanel.ts | MISSING | none | M |
| AM05 | Animation | Space plays/pauses | anim.ts | DONE | viewer/src/anim.ts:187 | S |
| D01 | Drawings | Document of all sheets with build/refresh | drawings.ts | PARTIAL | drawings_view.rs shows one sheet at a time, not the all-pages scroll | M |
| D02 | Drawings | Sheet picture | pdfview/pdf.js | PARTIAL | painted from DXF; PDF itself not rendered (I-028) | L |
| D03 | Drawings | Sheet facts, views, dimensions, warnings (click opens line) | drawings.ts | PARTIAL | lists shown; warning click to code unverified | S |
| D04 | Drawings | Hover/click view or dimension links to 3D, code (drawlink) | drawlink.ts | MISSING | drawings_view.rs header: not ported | L |
| D05 | Drawings | Export PDF/DXF all or per sheet | drawings:export | DONE | drawings_view.rs chips | S |
| D06 | Drawings | Single/all page switch, page previews, fit width | drawings.ts | MISSING | none | M |
| D07 | Drawings | Quote text to agent | drawings.ts | MISSING | none | S |
| D08 | Drawings | "Has not been built yet" note and Build | drawings.ts | DONE | drawings_view.rs | S |
| SK01 | Skills | Per-model levels Off/On demand/Always | skills.ts | DONE | skills_panel.rs | M |
| SK02 | Skills | Skill settings, reset, copy note, warnings | skills.ts | DONE | skills_panel.rs `configure_skill` | M |
| SK03 | Skills | Take over current version | skills:takeOver | DONE | skills_panel.rs `take_over_skill` | S |
| SK04 | Skills | Default level for new models | skills:setDefault | MISSING | core `set_skill_default` has no caller in app/src | S |
| SK05 | Skills | Own skills editor in Settings > Skills (create, edit, import, remove, check) | skilllibrary.ts, settings.ts | MISSING | settings tab only has "Open the Skills page" | L |
| SK06 | Skills | Skill copies updated on open, backups | workspace.ts | DONE | soma-core workspace.rs `update_project_skills` | S |
| ST01 | Settings | General: start page flags, build limit | settings.ts | DONE | settings_pages.rs general_tab | S |
| ST02 | Settings | Viewer tab | settings.ts | DONE | settings_pages.rs viewer_tab | S |
| ST03 | Settings | SOMA AI tab | aisettings.ts | PARTIAL | see AI16..AI20; no usage | M |
| ST04 | Settings | Shortcuts tab | shortcuts.ts | DONE | settings_pages.rs shortcuts_tab (lists keys that do not exist, e.g. Ctrl 1) | S |
| ST05 | Settings | Storage sizes, clear preview cache | storage:* | DONE | settings_pages.rs storage_tab | S |
| ST06 | Settings | About: versions, agents found, folders, Copy system info | about.ts | DONE | settings_pages.rs about_tab | S |
| ST07 | Settings | External agents switch and setup snippets | settings.ts | DONE | settings_pages.rs, external_bridge.rs | S |
| ST08 | Settings | settings.json validation, backup of bad file | settings.ts | DONE | soma-core settings.rs | S |
| H10 | Help | Help page: sections nav, guide, pictures | help.ts | DONE | panels.rs `help_panel`, help_images.rs | M |
| H11 | Help | Start tutorial / Watch video buttons at top of Help | help.ts | MISSING | none | S |
| TR01 | Tour | Guided tour with frame and Done ticks | tutorial.ts | PARTIAL | tour.rs: nine steps vs twelve, ticks untested | M |
| TR02 | Tour | Tour opens an example model "Tutorial" | tutorial.ts | MISSING | tour starts on the current state; no tutorial model | S |
| X01 | CLI/bridge | Connection service, bridge file | bridge.ts | DONE | somaai_external.rs, external_bridge.rs | M |
| X02 | CLI/bridge | status route | external.ts | DONE | handle_external | S |
| X03 | CLI/bridge | open route (new window) | external.ts | DONE | `new_window` spawns exe for .soma | S |
| X04 | CLI/bridge | open route for a folder | external.ts | MISSING | `new_window` returns None for non-.soma | S |
| X05 | CLI/bridge | new route (create model) | external.ts | MISSING | `NewWindow::Create` returns None | M |
| X06 | CLI/bridge | show route brings the window forward | external.ts | MISSING | `reveal` is a no-op | S |
| X07 | CLI/bridge | save route | external.ts | MISSING | returns error "not available" | S |
| X08 | CLI/bridge | screenshot route | external.ts | MISSING | returns 501 | M |
| X09 | CLI/bridge | install packages route | mcp.py tool_install_packages | MISSING | falls to 501 | S |
| X10 | CLI/bridge | render route / `soma render` stills | render.ts | DONE | render_job.rs, viewer render.ts | L |
| X11 | CLI/bridge | render video | render.ts | MISSING | stills only (I-031) | L |
| X12 | CLI/bridge | Headless windows (`--soma-headless`), idle close after 15 min | external.ts | MISSING | `headless()` always false | L |
| X13 | CLI/bridge | Note in window that an external agent is working | main.ts | MISSING | none found | S |
| X14 | CLI/bridge | Build cancel, packages env (E67) | packages.ts | DONE | soma-core packages.rs, app.rs build ensure_env | S |
| X15 | CLI/bridge | Update check logic | updates.ts | DONE | soma-core updates.rs | S |
