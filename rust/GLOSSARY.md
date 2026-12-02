# Glossary

Each domain term of the original, its meaning, and its name in Rust. Add to it as units bring new terms.

| Term | Meaning | Rust name |
| --- | --- | --- |
| SOMA | The app: Solid Object Modeling with Agents | crate `soma-app` (`rust/app`) |
| `soma` | The Python helper library and CLI, kept as a subprocess | `soma_cli` module (process wrapper) |
| `.soma` project | ZIP with Git inside | `soma_project` crate (planned) |
| model | One CadQuery project folder | `Model` (planned) |
| component | Another model placed inside this one | `Component` (planned) |
| pi / SOMA AI | The built-in agent, a Node sidecar over RPC | `somaai` module (planned) |
