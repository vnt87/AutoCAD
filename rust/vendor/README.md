# Vendored crates

## gpui (0.2.2, Apache-2.0)

Copy of the crates.io release without `examples/`, `tests/` and `docs/`, with one change in
`src/text_system/line_wrapper.rs`: `is_word_char` also accepts U+1E00 to U+1EFF (Latin Extended Additional). Without it gpui
treats the Vietnamese letters with two diacritics (ắ, ế, ộ, ...) as break opportunities and wraps a line in the middle of a word
("t" on one line, "ắt" on the next). `[patch.crates-io]` in `rust/Cargo.toml` selects it.

Drop this copy when an upstream release has the range (the fix is the one `matches!` line).
