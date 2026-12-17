// ==== bangladesh-national-identity-card
inline std::optional<error_kind> validate_compact(std::string_view s) {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return check_digits(s, {10, 13, 17});
}
// TESTS
void test_covers_worked_cases() {
    expect("123456789", error_kind::length);
}
