// ==== bangladesh-national-identity-card
private static function validateCompact(string $s): ?ErrorKind
{
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return self::checkDigits($s, [10, 13, 17]);
}
// TESTS
public function testCoversWorkedCases(): void
{
    $this->expect('123456789', ErrorKind::Length);
}
