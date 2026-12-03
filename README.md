# National Identity Card Number (NID) (Bangladesh)

Validate the **National Identity Card Number (NID)** of **Bangladesh** — জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) (বাংলাদেশ (Bāṃlādēśa)) across
15 programming languages, backed by a single language-neutral specification.

## At a glance

| | |
|---|---|
| Country | Bangladesh (বাংলাদেশ (Bāṃlādēśa)), ISO 3166 code `BD` |
| Identifier | National Identity Card Number (NID) |
| Native name | জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) |
| Example | `1234567890` (compact form `1234567890`) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length` |

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

**Where to find it:** Printed on the National ID card (smart card or laminated card), and asked for to register a SIM card, open a bank account or apply for a passport.

## Format and validation rules

**Format:** Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

**Rules:** Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.

Validation is not verification: a valid value is well formed, not proof that the identifier was
issued or belongs to a particular person.

## Specification

- [Language-neutral specification](../specifications/bangladesh-national-identity-card-with-specifications/spec/index.md)
- [Algorithm (pseudocode)](../specifications/bangladesh-national-identity-card-with-specifications/spec/algorithm.md)
- [Test vectors (JSON)](../specifications/bangladesh-national-identity-card-with-specifications/test-vectors.json)
- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))

## Implementations

Every package is standalone, has zero runtime dependencies, and agrees with the Rust reference
crate on every input:

| Language | Package | Documentation | Package spec |
|---|---|---|---|
| C | [`bangladesh-national-identity-card-c`](bangladesh-national-identity-card-c/) | [README](bangladesh-national-identity-card-c/README.md) | [spec](bangladesh-national-identity-card-c/spec/index.md) |
| C++ | [`bangladesh-national-identity-card-cpp`](bangladesh-national-identity-card-cpp/) | [README](bangladesh-national-identity-card-cpp/README.md) | [spec](bangladesh-national-identity-card-cpp/spec/index.md) |
| C# | [`bangladesh-national-identity-card-csharp`](bangladesh-national-identity-card-csharp/) | [README](bangladesh-national-identity-card-csharp/README.md) | [spec](bangladesh-national-identity-card-csharp/spec/index.md) |
| Elixir | [`bangladesh-national-identity-card-elixir`](bangladesh-national-identity-card-elixir/) | [README](bangladesh-national-identity-card-elixir/README.md) | [spec](bangladesh-national-identity-card-elixir/spec/index.md) |
| Go | [`bangladesh-national-identity-card-go`](bangladesh-national-identity-card-go/) | [README](bangladesh-national-identity-card-go/README.md) | [spec](bangladesh-national-identity-card-go/spec/index.md) |
| Java | [`bangladesh-national-identity-card-java`](bangladesh-national-identity-card-java/) | [README](bangladesh-national-identity-card-java/README.md) | [spec](bangladesh-national-identity-card-java/spec/index.md) |
| JavaScript | [`bangladesh-national-identity-card-javascript`](bangladesh-national-identity-card-javascript/) | [README](bangladesh-national-identity-card-javascript/README.md) | [spec](bangladesh-national-identity-card-javascript/spec/index.md) |
| Kotlin | [`bangladesh-national-identity-card-kotlin`](bangladesh-national-identity-card-kotlin/) | [README](bangladesh-national-identity-card-kotlin/README.md) | [spec](bangladesh-national-identity-card-kotlin/spec/index.md) |
| PHP | [`bangladesh-national-identity-card-php`](bangladesh-national-identity-card-php/) | [README](bangladesh-national-identity-card-php/README.md) | [spec](bangladesh-national-identity-card-php/spec/index.md) |
| Python | [`bangladesh-national-identity-card-python`](bangladesh-national-identity-card-python/) | [README](bangladesh-national-identity-card-python/README.md) | [spec](bangladesh-national-identity-card-python/spec/index.md) |
| Ruby | [`bangladesh-national-identity-card-ruby`](bangladesh-national-identity-card-ruby/) | [README](bangladesh-national-identity-card-ruby/README.md) | [spec](bangladesh-national-identity-card-ruby/spec/index.md) |
| Rust | [`bangladesh-national-identity-card-rust`](bangladesh-national-identity-card-rust/) | [README](bangladesh-national-identity-card-rust/README.md) | [spec](bangladesh-national-identity-card-rust/spec/index.md) |
| Swift | [`bangladesh-national-identity-card-swift`](bangladesh-national-identity-card-swift/) | [README](bangladesh-national-identity-card-swift/README.md) | [spec](bangladesh-national-identity-card-swift/spec/index.md) |
| TypeScript | [`bangladesh-national-identity-card-typescript`](bangladesh-national-identity-card-typescript/) | [README](bangladesh-national-identity-card-typescript/README.md) | [spec](bangladesh-national-identity-card-typescript/spec/index.md) |
| Zig | [`bangladesh-national-identity-card-zig`](bangladesh-national-identity-card-zig/) | [README](bangladesh-national-identity-card-zig/README.md) | [spec](bangladesh-national-identity-card-zig/spec/index.md) |

## Privacy and security

A national identifier is personal data. Validate it at the point of entry, store it only where
needed, and keep it out of logs, URLs, analytics, and error messages. None of these packages log,
store, or transmit input, and their errors carry no part of the rejected value.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](../LICENSE.md).
