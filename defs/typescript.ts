// ==== bangladesh-national-identity-card
function validateCompact(s: string): ErrorKind | null {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return checkDigits(s, [10, 13, 17]);
}
// TESTS
test("covers worked cases", () => {
    expect(validate("123456789")).toEqual({ valid: false, error: "Length" });
});
