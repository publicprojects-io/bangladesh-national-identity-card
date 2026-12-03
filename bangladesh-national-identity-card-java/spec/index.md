# Spec: National Identity Card Number (NID) (Bangladesh) — Java

- **Package**: `io.publicprojects:bangladesh-national-identity-card-with-java`
- **Source**: [`src/main/java/io/publicprojects/bangladesh_national_identity_card/BangladeshNationalIdentityCard.java`](../src/main/java/io/publicprojects/bangladesh_national_identity_card/BangladeshNationalIdentityCard.java)
- **Status**: implemented
- **Twin**: the Rust crate `bangladesh-national-identity-card`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `bangladesh-national-identity-card` components and validator; [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))

This file is the contract for the package and the source of truth. Where the code, the
Javadoc, the README or the tests disagree with it, this file wins: fix the other file, or
change this spec on purpose and bring the others, and the Rust twin, into line in the same change.

## Identifier

| | |
|---|---|
| Country | Bangladesh (বাংলাদেশ (Bāṃlādēśa)) |
| ISO 3166 code | `BD` |
| Identifier | National Identity Card Number (NID) |
| Native name | জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) |
| Check digit | none published |

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

Where a person finds it: Printed on the National ID card (smart card or laminated card), and asked for to register a SIM card, open a bank account or apply for a passport.

## Format

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

## Normalization

### `BangladeshNationalIdentityCard.compact(String value) : String`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; throws `NullPointerException` only for null.
- Idempotent: `compact(compact(x)).equals(compact(x))`.

| Input | `compact` |
|---|---|
| `1234567890` | `1234567890` |

## Contract

### `BangladeshNationalIdentityCard.validate(String value) : Optional<ErrorKind>`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.
- The rules are tried in this order and the first broken is returned:

1. `ErrorKind.CHARACTERS`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `ErrorKind.LENGTH`: too few or too many characters once separators are removed.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `Optional.empty()` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `Optional.empty()`, `Err(Error::K)` ↔ `Optional.of(ErrorKind.K)`).

- `BangladeshNationalIdentityCard.isValid(x)` is true exactly when `validate(x)` is empty.
- `BangladeshNationalIdentityCard.parse(x)` throws `IdentifierException` with `kind() == e` exactly when `validate(x)` is `Optional.of(e)`; otherwise it holds `compact(x)`.
- `BangladeshNationalIdentityCard.tryParse(x)` is empty exactly when `parse` would throw.
- `value()` and `toString()` give the compact form; `equals`, `hashCode` and `compareTo` use it.
- The constructor is private.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `ErrorKind.CHARACTERS` | `characters that cannot appear in this identifier` | yes |
| `ErrorKind.LENGTH` | `the wrong number of characters` | yes |
| `ErrorKind.CHECKSUM` | `the check digit or check letter does not match` | no |
| `ErrorKind.DATE` | `an embedded date that is not a real calendar date` | no |
| `ErrorKind.STRUCTURE` | `a structural rule of the scheme is broken` | no |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `1234567890` | `Optional.empty()` |
| `123456789` | `Optional.of(ErrorKind.LENGTH)` |
| `§234567890` | `Optional.of(ErrorKind.CHARACTERS)` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no string makes validation fail with anything other than an error kind, including empty
  strings, multi-byte characters at any position and strings of any length.
- No runtime dependencies, no code shared with other packages.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file, and the Rust twin's spec;
2. the code in `src/main/java/io/publicprojects/bangladesh_national_identity_card/BangladeshNationalIdentityCard.java`, and the Rust twin's;
3. the Javadoc and the README;
4. the tests, including the worked examples table above.

## References

- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))
- Lily Design System `bangladesh-national-identity-card-input` and `bangladesh-national-identity-card-view` component documentation.
