# ==== bangladesh-national-identity-card
def _validate_compact(s: str) -> ErrorKind | None:
    # Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    # because none is published.
    return _check_digits(s, 10, 13, 17)
# TESTS
def test_covers_worked_cases() -> None:
    expect("123456789", ErrorKind.LENGTH)
