//! JS number printing where the original writes `String(value)`.

/// `String(n)` for the finite numbers drawings hold: integers without a fraction, others in the shortest form.
pub fn to_string(n: f64) -> String {
    crate::js::number_to_string(n)
}

#[cfg(test)]
mod tests {
    #[test]
    fn prints_like_js() {
        assert_eq!(super::to_string(12.0), "12");
        assert_eq!(super::to_string(12.5), "12.5");
        assert_eq!(super::to_string(-0.0), "0");
        assert_eq!(super::to_string(1e21), "1e+21");
    }
}
