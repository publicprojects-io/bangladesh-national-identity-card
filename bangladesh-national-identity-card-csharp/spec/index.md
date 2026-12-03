# Spec: National Identity Card Number (NID) (Bangladesh) — C#

- **Package**: `PublicProjects.BangladeshNationalIdentityCard`
- **Source**: [`src/PublicProjects.BangladeshNationalIdentityCard/BangladeshNationalIdentityCard.cs`](../src/PublicProjects.BangladeshNationalIdentityCard/BangladeshNationalIdentityCard.cs)
- **Status**: implemented
- **Twin**: the Rust crate `bangladesh-national-identity-card`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `bangladesh-national-identity-card` components and validator; [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))

This file is the contract for the package and the source of truth. Where the code, the
XML documentation, the README or the tests disagree with it, this file wins: fix the other file, or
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

### `BangladeshNationalIdentityCard.Compact(string value) : string`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; throws `ArgumentNullException` only for null.
- Idempotent: `Compact(Compact(x)) == Compact(x)`.

| Input | `compact` |
|---|---|
| `1234567890` | `1234567890` |

## Contract

### `BangladeshNationalIdentityCard.Validate(string value) : BangladeshNationalIdentityCardError?`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.
- The rules are tried in this order and the first broken is returned:

1. `BangladeshNationalIdentityCardError.Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `BangladeshNationalIdentityCardError.Length`: too few or too many characters once separators are removed.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `null` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `null`, `Err(Error::K)` ↔ `BangladeshNationalIdentityCardError.K`).

- `BangladeshNationalIdentityCard.IsValid(x)` is true exactly when `Validate(x)` is null; it is false for null.
- `BangladeshNationalIdentityCard.Parse(x)` throws `BangladeshNationalIdentityCardException` with `Error == e` exactly when `Validate(x) == e`; otherwise it holds `Compact(x)`.
- `BangladeshNationalIdentityCard.TryParse(x, out id)` returns false exactly when `Parse` would throw.
- `Value` and `ToString()` give the compact form; equality and hashing compare it.
- The constructor is private; `default` holds an empty string and was never validated.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `BangladeshNationalIdentityCardError.Characters` | `characters that cannot appear in this identifier` | yes |
| `BangladeshNationalIdentityCardError.Length` | `the wrong number of characters` | yes |
| `BangladeshNationalIdentityCardError.Checksum` | `the check digit or check letter does not match` | no |
| `BangladeshNationalIdentityCardError.Date` | `an embedded date that is not a real calendar date` | no |
| `BangladeshNationalIdentityCardError.Structure` | `a structural rule of the scheme is broken` | no |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `1234567890` | `null` |
| `123456789` | `BangladeshNationalIdentityCardError.Length` |
| `§234567890` | `BangladeshNationalIdentityCardError.Characters` |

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
2. the code in `src/PublicProjects.BangladeshNationalIdentityCard/BangladeshNationalIdentityCard.cs`, and the Rust twin's;
3. the XML documentation and the README;
4. the tests, including the worked examples table above.

## References

- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))
- Lily Design System `bangladesh-national-identity-card-input` and `bangladesh-national-identity-card-view` component documentation.
