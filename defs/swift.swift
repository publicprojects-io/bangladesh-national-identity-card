// ==== bangladesh-national-identity-card
private func validateCompact(_ s: [UInt8]) -> ErrorKind? {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    checkDigits(s, 10, 13, 17)
}
// TESTS
func testCoversWorkedCases() {
    expect("123456789", .length)
}
