// ==== bangladesh-national-identity-card
function validateCompact(s) {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return checkDigits(s, [10, 13, 17]);
}
// TESTS
test("covers worked cases", () => {
    assert.deepEqual(validate("123456789"), { valid: false, error: "Length" });
});
