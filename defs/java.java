// ==== bangladesh-national-identity-card
private static ErrorKind validateCompact(String s) {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return checkDigits(s, 10, 13, 17);
}
// TESTS
@Test
void coversWorkedCases() {
    expect("123456789", ErrorKind.LENGTH);
}
