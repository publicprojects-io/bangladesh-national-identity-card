// ==== bangladesh-national-identity-card
static E validate_compact(const char *s, size_t n) {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return check_digits(s, n, (const size_t[]){10, 13, 17}, 3);
}
// TESTS
static void test_covers_worked_cases(void) {
    expect("123456789", E_LENGTH);
}
