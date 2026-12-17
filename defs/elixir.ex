# ==== bangladesh-national-identity-card
defp validate_compact(s) do
  # Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
  # because none is published.
  check_digits(s, [10, 13, 17])
end
# TESTS
test "covers worked cases" do
  expect("123456789", :length)
end
