// ==== bangladesh-national-identity-card
func validateCompact(s string) ErrorKind {
	// Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
	// because none is published.
	return checkDigits(s, 10, 13, 17)
}
// TESTS
func TestCoversWorkedCases(t *testing.T) {
	expect(t, "123456789", Length)
}
