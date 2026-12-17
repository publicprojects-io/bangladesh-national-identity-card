// ==== bangladesh-national-identity-card
/// The longest compact form a valid value can have.
const max_compact_length: usize = 17;

fn validateCompact(s: []const u8) ?ErrorKind {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return checkDigits(s, &.{ 10, 13, 17 });
}
// TESTS
test "covers_worked_cases" {
    try expect("123456789", .length);
}
