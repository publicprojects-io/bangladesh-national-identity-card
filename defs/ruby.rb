# ==== bangladesh-national-identity-card
def validate_compact(s)
  # Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
  # because none is published.
  check_digits(s, 10, 13, 17)
end
# TESTS
def test_covers_worked_cases
  assert_kind "123456789", :length
end
