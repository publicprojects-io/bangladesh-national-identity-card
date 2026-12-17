// ==== bangladesh-national-identity-card
// EXAMPLE: "1234567890"
/// Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen
/// (the thirteen-digit number with the four-digit year of birth in front). The check-digit
/// algorithm is not published.
fn validate_compact(s: &str) -> Result<(), E> {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    check_digits(s, &[10, 13, 17])
}
// TESTS
#[test]
fn covers_worked_cases() {
    assert_eq!(validate("123456789"), Err(E::Length));
}
