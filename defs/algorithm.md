## Steps

The input `s` is the compact form of the value (see [Normalization](format.md#normalization)).

This identifier is checked for format only: there is no published check digit, so no checksum
is applied.

1. **Characters and length.** Every character of `s` must be an ASCII digit, else report
   `Characters`; `len(s)` must be 10, 13 or 17, else report `Length`. This is
   `check_digits(s, [10, 13, 17])`.
2. Accept.

## Pseudocode

```text
function validate_compact(s):
    check_digits(s, [10, 13, 17])                             # Characters, Length
    accept
```

## Notes

- Format only. The three lengths are the smart card (10), the older laminated card (13), and the 13-digit number with the four-digit year of birth in front (17). No check-digit algorithm is published, and the year prefix of the 17-digit form is not checked.
- Non-ASCII input fails step 1, so it is always `Characters`; so is the empty string. Any
  string of only ASCII digits with an allowed length is accepted.
