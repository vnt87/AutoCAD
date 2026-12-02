//! Number fields that take small calculations and units (`evalNumber` of `app/src/shared/units.ts`): "20 - 2.5", "1.5 in"
//! in a mm field, "1/4 in", "2 x 3 mm", mixed numbers in inches ("1-1/2"). Parsed by hand, never evaluated: the text comes
//! from the user, the units from the project. The unit table (`length_scale`) is the verified port in `crate::shared`.
//!
//! `evalNumber` was one of the functions the shared port keeps in TypeScript (it builds on JS regex sticky matching), so
//! this is a hand port, with the cases of `app/test/unit.mjs` as tests.

use fancy_regex::{Captures, Regex};
use std::sync::OnceLock;

pub const MM_PER_INCH: f64 = 25.4;

/// Result of reading a number field.
#[derive(Debug, Clone, PartialEq)]
pub enum EvalResult {
    /// `units`: the text named a unit ("1.5 in"), as opposed to a bare number.
    Ok {
        value: f64,
        units: bool,
    },
    Err(String),
}

/// JS `\s` (also what `String.prototype.trim` strips): Rust's `char::is_whitespace` misses U+FEFF and has U+0085.
fn js_ws(c: char) -> bool {
    matches!(
        c,
        '\t' | '\n' | '\u{b}' | '\u{c}' | '\r' | ' ' | '\u{a0}' | '\u{1680}' | '\u{2000}'
            ..='\u{200a}'
                | '\u{2028}'
                | '\u{2029}'
                | '\u{202f}'
                | '\u{205f}'
                | '\u{3000}'
                | '\u{feff}'
    )
}

/// Letters of a unit name (`[a-zµ]` with the `i` flag: also the Greek mu that case-folds to the micro sign).
fn unit_letter(c: char) -> bool {
    c.is_ascii_alphabetic() || matches!(c, 'µ' | 'μ' | 'Μ')
}

fn unit_quote(c: char) -> bool {
    matches!(c, '"' | '″' | '\'' | '′')
}

fn is_unit(t: &str) -> bool {
    let mut it = t.chars();
    match it.next() {
        Some(c) if unit_quote(c) => it.next().is_none(),
        Some(c) if unit_letter(c) => it.all(unit_letter),
        _ => false,
    }
}

/// Millimetres per unit, `None` when `unit` is not a length (deg, %, none).
pub fn length_scale(unit: Option<&str>) -> Option<f64> {
    crate::shared::length_scale(unit.map(str::to_string))
        .ok()
        .flatten()
}

fn re_x() -> &'static Regex {
    static R: OnceLock<Regex> = OnceLock::new();
    R.get_or_init(|| Regex::new(r"[×xX](?=[\t\n\x0B\x0C\r \x{a0}\x{1680}\x{2000}-\x{200a}\x{2028}\x{2029}\x{202f}\x{205f}\x{3000}\x{feff}]*[0-9.(])").unwrap())
}

fn re_thousands() -> &'static Regex {
    static R: OnceLock<Regex> = OnceLock::new();
    // `\b` after three digits: the next character is no word character
    R.get_or_init(|| Regex::new(r"([0-9]),(?=[0-9]{3}(?![A-Za-z0-9_]))").unwrap())
}

fn re_decimal_comma() -> &'static Regex {
    static R: OnceLock<Regex> = OnceLock::new();
    R.get_or_init(|| Regex::new(r"([0-9]),([0-9])").unwrap())
}

/// "1-1/2" and "1 1/2" as 1½. `inch_only`: only when an inch unit follows (a mm or unit-less field).
fn mixed_numbers(s: &str, inch_only: bool) -> String {
    static ANY: OnceLock<Regex> = OnceLock::new();
    static INCH: OnceLock<Regex> = OnceLock::new();
    let ws = r"[\t\n\x0B\x0C\r \x{a0}\x{1680}\x{2000}-\x{200a}\x{2028}\x{2029}\x{202f}\x{205f}\x{3000}\x{feff}]";
    let base = format!(r"(?<![0-9.,/])([0-9]+)(?:-|{ws}+)([0-9]+)/([0-9]+)(?![0-9.])");
    let re = if inch_only {
        INCH.get_or_init(|| {
            Regex::new(&format!(
                r#"{base}(?={ws}*(?:inch(?:es)?(?![A-Za-z0-9_])|in(?![A-Za-z0-9_])|["″]))"#
            ))
            .unwrap()
        })
    } else {
        ANY.get_or_init(|| Regex::new(&base).unwrap())
    };
    re.replace_all(s, |c: &Captures| format!("({}+{}/{})", &c[1], &c[2], &c[3]))
        .into_owned()
}

/// Splits the text into tokens: numbers, `+ - * / ( )`, unit names and quote marks. `Err` is the rest that cannot be read.
fn tokenize(s: &str) -> Result<Vec<String>, String> {
    let ch: Vec<char> = s.chars().collect();
    let mut tokens = Vec::new();
    let mut at = 0;
    let digits = |from: usize| ch[from..].iter().take_while(|c| c.is_ascii_digit()).count();
    // exponent after a number: `e`, optional sign, at least one digit; returns its length
    let exponent = |from: usize| -> usize {
        if !matches!(ch.get(from), Some('e' | 'E')) {
            return 0;
        }
        let mut j = from + 1;
        if matches!(ch.get(j), Some('+' | '-')) {
            j += 1;
        }
        let d = digits(j);
        if d == 0 { 0 } else { j + d - from }
    };
    loop {
        let mut i = at;
        while i < ch.len() && js_ws(ch[i]) {
            i += 1;
        }
        if i >= ch.len() {
            break;
        }
        let c = ch[i];
        let end = if c.is_ascii_digit() {
            let mut j = i + digits(i);
            if ch.get(j) == Some(&'.') {
                j += 1 + digits(j + 1);
            }
            j + exponent(j)
        } else if c == '.' && ch.get(i + 1).is_some_and(|d| d.is_ascii_digit()) {
            let j = i + 1 + digits(i + 1);
            j + exponent(j)
        } else if matches!(c, '+' | '-' | '*' | '/' | '(' | ')') || unit_quote(c) {
            i + 1
        } else if unit_letter(c) {
            i + ch[i..].iter().take_while(|c| unit_letter(**c)).count()
        } else {
            break;
        };
        tokens.push(ch[i..end].iter().collect());
        at = end;
    }
    let rest: String = ch[at..].iter().collect();
    let rest = rest.trim_matches(js_ws);
    if rest.is_empty() {
        Ok(tokens)
    } else {
        Err(format!("Cannot read “{rest}”."))
    }
}

struct Parser<'a> {
    tokens: Vec<String>,
    i: usize,
    named: bool,
    field: Option<f64>,
    unit: Option<&'a str>,
}

impl Parser<'_> {
    fn peek(&self) -> Option<&str> {
        self.tokens.get(self.i).map(String::as_str)
    }

    /// factor := ('-'|'+') factor | number | '(' expr ')'
    fn factor(&mut self) -> Result<f64, String> {
        let Some(t) = self.tokens.get(self.i).cloned() else {
            return Err("The calculation ends too early.".into());
        };
        self.i += 1;
        match t.as_str() {
            "-" => return self.factor().map(|v| -v),
            "+" => return self.factor(),
            "(" => {
                let v = self.expr()?;
                let close = self.tokens.get(self.i).is_some_and(|t| t == ")");
                self.i += 1;
                return if close {
                    Ok(v)
                } else {
                    Err("A bracket is not closed.".into())
                };
            }
            _ => {}
        }
        // JS `Number(t)`: only digit-led tokens are numbers here ("inf" and "nan" parse in Rust, not in JS)
        let numeric = t.starts_with(|c: char| c.is_ascii_digit() || c == '.');
        match t.parse::<f64>() {
            Ok(n) if numeric && n.is_finite() => Ok(n),
            _ => Err(format!("Cannot read “{t}”.")),
        }
    }

    /// term := factor (('*'|'/') factor | unit)*
    fn term(&mut self) -> Result<f64, String> {
        let mut v = self.factor()?;
        loop {
            let Some(t) = self.peek().map(str::to_string) else {
                return Ok(v);
            };
            if t == "*" || t == "/" {
                self.i += 1;
                let r = self.factor()?;
                if t == "/" && r == 0.0 {
                    return Err("Division by zero.".into());
                }
                v = if t == "*" { v * r } else { v / r };
            } else if is_unit(&t) {
                self.i += 1;
                let Some(k) = length_scale(Some(&t)) else {
                    return Err(format!(
                        "“{t}” is not a unit SOMA knows. Lengths: mm, cm, m, in, ft."
                    ));
                };
                let Some(field) = self.field else {
                    return Err(match self.unit.filter(|u| !u.is_empty()) {
                        Some(u) => format!("This field is in {u}, not a length."),
                        None => "This field has no unit, leave out the unit.".into(),
                    });
                };
                v = (v * k) / field;
                self.named = true;
            } else {
                return Ok(v);
            }
        }
    }

    /// expr := term (('+'|'-') term)*
    fn expr(&mut self) -> Result<f64, String> {
        let mut v = self.term()?;
        while matches!(self.peek(), Some("+" | "-")) {
            let plus = self.tokens[self.i] == "+";
            self.i += 1;
            let r = self.term()?;
            v = if plus { v + r } else { v - r };
        }
        Ok(v)
    }
}

/// The value of a number field. `unit` is the field's unit: numbers without a unit are in it, a length named in the text
/// ("1.5 in") is converted to it. A unit applies to the number or the product before it: "1/4 in" is a quarter inch,
/// "2 x 3 mm" is 6 mm. `units` in the result: the text named one. Decimal comma is accepted where it cannot be a
/// separator between thousands.
pub fn eval_number(text: &str, unit: Option<&str>) -> EvalResult {
    let field = length_scale(unit);
    let mut s = text
        .trim_matches(js_ws)
        .replace(['−', '–'], "-")
        .replace('÷', "/");
    s = re_x().replace_all(&s, "*").into_owned();
    // "1,5" is 1.5, "1,000.5" is a thousands separator
    s = if s.contains('.') {
        re_thousands().replace_all(&s, "$1").into_owned()
    } else {
        re_decimal_comma().replace_all(&s, "$1.$2").into_owned()
    };
    if s.is_empty() {
        return EvalResult::Err("Enter a number.".into());
    }
    // Mixed numbers as written in the US: "1-1/2" and "1 1/2" are 1½, not 1 − ½ (fasteners.py reads them the same way).
    // Only for inches: in an inch field, or followed by an inch unit ("1-1/2 in" in a mm field). Elsewhere "20-1/2" stays
    // 19.5, as anyone who works in mm means it. With spaces, "20 - 1/2" is always a subtraction
    s = mixed_numbers(&s, field != Some(MM_PER_INCH));
    let tokens = match tokenize(&s) {
        Ok(t) => t,
        Err(e) => return EvalResult::Err(e),
    };
    let mut p = Parser {
        tokens,
        i: 0,
        named: false,
        field,
        unit,
    };
    let v = match p.expr() {
        Ok(v) => v,
        Err(e) => return EvalResult::Err(e),
    };
    if p.i < p.tokens.len() {
        return EvalResult::Err(if p.tokens[p.i] == ")" {
            "A bracket is closed that was not opened.".into()
        } else {
            format!("Cannot read “{}”.", p.tokens[p.i..].join(" "))
        });
    }
    if !v.is_finite() {
        return EvalResult::Err("The result is not a number.".into());
    }
    EvalResult::Ok {
        value: v,
        units: p.named,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// As the test in `app/test/unit.mjs`: the value rounded to six digits, or the error.
    fn v(text: &str, unit: Option<&str>) -> Result<f64, String> {
        match eval_number(text, unit) {
            EvalResult::Ok { value, .. } => Ok((value * 1e6).round() / 1e6),
            EvalResult::Err(e) => Err(e),
        }
    }

    #[test]
    fn calculations_and_units_convert_to_the_fields_unit() {
        let cases: &[(&str, Option<&str>, f64)] = &[
            ("20 - 2.5", Some("mm"), 17.5),
            ("2 * (3 + 4)", Some("mm"), 14.0),
            ("-5 + 2", Some("mm"), -3.0),
            ("10 / 4", None, 2.5),
            ("1,5", Some("mm"), 1.5),
            ("1,000.5", Some("mm"), 1000.5),
            ("1.5 in", Some("mm"), 38.1),
            ("1.5in", Some("mm"), 38.1),
            ("1.5\"", Some("mm"), 38.1),
            ("1/4 in", Some("mm"), 6.35),
            ("1 in + 3", Some("mm"), 28.4),
            ("2 x 3 mm", Some("mm"), 6.0),
            ("6.35 mm", Some("in"), 0.25),
            ("1 ft", Some("in"), 12.0),
            ("2 cm", Some("mm"), 20.0),
            ("10 mm / 2", Some("mm"), 5.0),
            ("−3", Some("mm"), -3.0),
            ("0.5 m", Some("mm"), 500.0),
            // mixed numbers the US way, only in inches
            ("1-1/2", Some("in"), 1.5),
            ("1-1/2 in", Some("mm"), 38.1),
            ("1 1/4\"", Some("mm"), 31.75),
            ("1-1/2 inch", Some("mm"), 38.1),
            ("-1-1/2", Some("in"), -1.5),
            ("2 x 1 1/2", Some("in"), 3.0),
            ("20 - 1/2", Some("in"), 19.5),
            ("3/4-1/2", Some("in"), 0.25),
            ("1.5-1/2", Some("in"), 1.0),
            ("20-1/2", Some("mm"), 19.5),
            ("20 - 1/2", Some("mm"), 19.5),
            ("20-1/2 mm", Some("mm"), 19.5),
            ("20-1/2", None, 19.5),
        ];
        let bad: Vec<String> = cases
            .iter()
            .filter(|(t, u, want)| v(t, *u) != Ok(*want))
            .map(|(t, u, want)| format!("{t} [{u:?}] = {:?}, expected {want}", v(t, *u)))
            .collect();
        assert!(bad.is_empty(), "{}", bad.join(" | "));
    }

    #[test]
    fn nonsense_is_refused_with_a_reason() {
        for (t, u) in [
            ("", Some("mm")),
            ("abc", Some("mm")),
            ("3 in", Some("deg")),
            ("3 in", None),
            ("5 / 0", Some("mm")),
            ("(2 + 3", Some("mm")),
            ("2 + 3)", Some("mm")),
            ("3 kg", Some("mm")),
            ("2 +", Some("mm")),
        ] {
            assert!(v(t, u).is_err(), "{t} [{u:?}] was accepted");
        }
        assert!(v("3 in", Some("deg")).unwrap_err().contains("not a length"));
        assert!(v("3 kg", Some("mm")).unwrap_err().contains("kg"));
    }

    #[test]
    fn messages_are_those_of_the_original() {
        assert_eq!(v("", Some("mm")).unwrap_err(), "Enter a number.");
        assert_eq!(v("5 / 0", None).unwrap_err(), "Division by zero.");
        assert_eq!(v("(2", None).unwrap_err(), "A bracket is not closed.");
        assert_eq!(
            v("2)", None).unwrap_err(),
            "A bracket is closed that was not opened."
        );
        assert_eq!(
            v("2 +", None).unwrap_err(),
            "The calculation ends too early."
        );
        assert_eq!(
            v("3 in", None).unwrap_err(),
            "This field has no unit, leave out the unit."
        );
        assert_eq!(
            v("3 in", Some("deg")).unwrap_err(),
            "This field is in deg, not a length."
        );
        assert_eq!(
            v("3 kg", Some("mm")).unwrap_err(),
            "“kg” is not a unit SOMA knows. Lengths: mm, cm, m, in, ft."
        );
        assert_eq!(v("abc", Some("mm")).unwrap_err(), "Cannot read “abc”.");
        assert_eq!(v("2 $", None).unwrap_err(), "Cannot read “$”.");
        assert_eq!(v("2 3", None).unwrap_err(), "Cannot read “3”.");
        assert_eq!(v("1e999", None).unwrap_err(), "Cannot read “1e999”.");
    }

    #[test]
    fn reports_whether_a_unit_was_named() {
        // 1.5 * 25.4 / 1 is not exactly 38.1 in binary: the panel rounds such values (`clean_number` in params.rs)
        let EvalResult::Ok { value, units } = eval_number("1.5 in", Some("mm")) else {
            panic!("1.5 in is a length");
        };
        assert!(units && (value - 38.1).abs() < 1e-9);
        assert_eq!(
            eval_number("38", Some("mm")),
            EvalResult::Ok {
                value: 38.0,
                units: false
            }
        );
    }

    #[test]
    fn exponents_and_leading_dots() {
        assert_eq!(v("1e3", None), Ok(1000.0));
        assert_eq!(v(".5 + 5.", None), Ok(5.5));
        assert_eq!(v("1.5e-1", None), Ok(0.15));
        // an `e` without digits after it is a unit name, which a unit-less field refuses
        assert!(v("2e", None).is_err());
    }
}
