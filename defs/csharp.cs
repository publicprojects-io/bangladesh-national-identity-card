// ==== bangladesh-national-identity-card
private static E? ValidateCompact(string s)
{
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return CheckDigits(s, 10, 13, 17);
}
// TESTS
/// <summary>Covers worked cases.</summary>
[Fact]
public void CoversWorkedCases()
{
    Assert.Equal(E.Length, Id.Validate("123456789"));
}
