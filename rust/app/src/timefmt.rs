//! "today 23:18", "yesterday 23:18" or a date, for the save state in the top bar (the Electron app's `whenText`).

/// Days since 1970-01-01 of a civil date (Howard Hinnant's algorithm), so no time library is needed.
fn days_from_civil(y: i64, m: i64, d: i64) -> i64 {
    let y = if m <= 2 { y - 1 } else { y };
    let era = y.div_euclid(400);
    let yoe = y - era * 400;
    let doy = (153 * (if m > 2 { m - 3 } else { m + 9 }) + 2) / 5 + d - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    era * 146097 + doe - 719468
}

/// `iso` is a git author date (`2026-12-02T23:18:00+01:00`); `now_utc` is Unix seconds. The commit's own zone offset
/// stands in for the reader's zone, which is the same machine's in practice.
pub fn when_text(iso: &str, now_utc: i64) -> Option<String> {
    let (date, rest) = iso.split_once('T')?;
    let mut dp = date.split('-');
    let (y, m, d): (i64, i64, i64) = (
        dp.next()?.parse().ok()?,
        dp.next()?.parse().ok()?,
        dp.next()?.parse().ok()?,
    );
    let hhmm = rest.get(..5)?;
    // only checked here: the text shows the commit's own HH:MM
    hhmm.get(..2)?.parse::<i64>().ok()?;
    hhmm.get(3..5)?.parse::<i64>().ok()?;
    let tz = rest.get(8..).unwrap_or("");
    let offset = if let Some(z) = tz.strip_prefix('+').or_else(|| tz.strip_prefix('-')) {
        let secs = z.get(..2)?.parse::<i64>().ok()? * 3600 + z.get(3..5)?.parse::<i64>().ok()? * 60;
        if tz.starts_with('-') { -secs } else { secs }
    } else {
        0
    };
    let commit_day = days_from_civil(y, m, d);
    let today = (now_utc + offset).div_euclid(86400);
    Some(match today - commit_day {
        0 => crate::tf!("today {}", hhmm),
        1 => crate::tf!("yesterday {}", hhmm),
        _ => format!("{y:04}-{m:02}-{d:02}"),
    })
}

pub fn now_unix() -> i64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_or(0, |d| d.as_secs() as i64)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn today_yesterday_and_older() {
        // 2026-12-03 01:30 in +01:00 is 00:30 UTC
        let now = days_from_civil(2026, 12, 3) * 86400 + 30 * 60;
        assert_eq!(
            when_text("2026-12-03T00:10:00+01:00", now).as_deref(),
            Some("today 00:10")
        );
        assert_eq!(
            when_text("2026-12-02T23:18:00+01:00", now).as_deref(),
            Some("yesterday 23:18")
        );
        assert_eq!(
            when_text("2026-11-20T09:00:00+01:00", now).as_deref(),
            Some("2026-11-20")
        );
        assert_eq!(when_text("garbage", now), None);
    }

    #[test]
    fn epoch_day_count() {
        assert_eq!(days_from_civil(1970, 1, 1), 0);
        assert_eq!(days_from_civil(2000, 3, 1), 11017);
    }
}
