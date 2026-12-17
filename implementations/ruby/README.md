# bangladesh-national-identity-card-with-ruby

Validate the **National Identity Card Number (NID)** of **Bangladesh** — জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) (বাংলাদেশ (Bāṃlādēśa)) — in Ruby.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Ruby twin of the Rust crate [`bangladesh-national-identity-card`](https://github.com/publicprojects-io/bangladesh-national-identity-card/tree/main/implementations/rust): same rules, same results.

## Introduction

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

**Where to find it:** Printed on the National ID card (smart card or laminated card), and asked for to register a SIM card, open a bank account or apply for a passport.

| | |
|---|---|
| Country | Bangladesh (বাংলাদেশ (Bāṃlādēśa)), ISO 3166 code `BD` |
| Identifier | National Identity Card Number (NID) |
| Native name | জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) |
| Check digit | none published; format rules only |

People mistype identifiers. A check digit, where the scheme has one, catches most single-digit
mistakes and swapped neighbours; format and date rules catch much of the rest. Validating at
the point of entry turns a silent data-quality problem into an immediate, specific message.

Validation is not verification. A valid value is well formed; only the issuing authority can say
whether it was issued, and to whom.

## Installation

```sh
gem install publicprojects-bangladesh-national-identity-card
```

Or in a Gemfile:

```ruby
gem "publicprojects-bangladesh-national-identity-card"
```

The gem needs Ruby 3.0 or later and has no dependencies. Load it with `require "publicprojects/bangladesh_national_identity_card"`; everything lives in the module `PublicProjects::BangladeshNationalIdentityCard`, so gems of this family can be loaded together.

## Quick start

```ruby
require "publicprojects/bangladesh_national_identity_card"

# A well-formed value passes.
PublicProjects::BangladeshNationalIdentityCard.validate("1234567890") # => nil
PublicProjects::BangladeshNationalIdentityCard.valid?("1234567890") # => true

# A malformed value fails with the rule it broke.
PublicProjects::BangladeshNationalIdentityCard.validate("§234567890") # => :characters
```

## Tutorial

### 1. Validate what the user typed

```ruby
require "publicprojects/bangladesh_national_identity_card"

typed = "1234567890"
PublicProjects::BangladeshNationalIdentityCard.validate(typed) # => nil
PublicProjects::BangladeshNationalIdentityCard.valid?(typed) # => true
```

### 2. Tell the user what is wrong

```ruby
require "publicprojects/bangladesh_national_identity_card"

messages = {
  characters: "This number contains characters that are not allowed.",
  length: "This number has the wrong number of characters.",
  checksum: "This number looks mistyped: its check digit does not match.",
  date: "The date of birth in this number is not a real date.",
  structure: "This number does not follow the issuing rules."
}

error = PublicProjects::BangladeshNationalIdentityCard.validate("§234567890")
error # => :characters
messages.fetch(error) # => "This number contains characters that are not allowed."
```

### 3. Keep the validated value

```ruby
require "publicprojects/bangladesh_national_identity_card"

number = PublicProjects::BangladeshNationalIdentityCard::Identifier.parse("1234567890")
number.value # => "1234567890"
number.to_s # => "1234567890"
"stored #{number.value.length} characters" # => "stored 10 characters"
```

### 4. Normalize before storing

```ruby
require "publicprojects/bangladesh_national_identity_card"

PublicProjects::BangladeshNationalIdentityCard.compact("1234567890") # => "1234567890"
```

### 5. Check many values at once

```ruby
require "publicprojects/bangladesh_national_identity_card"

inputs = ["1234567890", "§234567890", ""]
inputs.select { |value| PublicProjects::BangladeshNationalIdentityCard.valid?(value) } # => ["1234567890"]
inputs.count { |value| PublicProjects::BangladeshNationalIdentityCard.validate(value) } # => 2
```

### 6. Catch an invalid value

```ruby
require "publicprojects/bangladesh_national_identity_card"

error =
  begin
    PublicProjects::BangladeshNationalIdentityCard::Identifier.parse("§234567890")
  rescue PublicProjects::BangladeshNationalIdentityCard::Error => e
    e
  end
error.kind # => :characters
error.message # => "characters that cannot appear in this identifier"
PublicProjects::BangladeshNationalIdentityCard.describe(:characters) # => "characters that cannot appear in this identifier"

PublicProjects::BangladeshNationalIdentityCard::Identifier.try_parse("§234567890") # => nil
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1234567890` | `nil` |
| `123456789` | `:length` |
| `§234567890` | `:characters` |

## Format

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

## Validation rules

Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `:characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§234567890` |
| `:length` | too few or too many characters once separators are removed | `123456789` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `PublicProjects::BangladeshNationalIdentityCard.validate(value) -> Symbol or nil` | Check a value; on failure, name the rule it broke. |
| `PublicProjects::BangladeshNationalIdentityCard.valid?(value) -> true or false` | Check a value when only yes or no matters. |
| `PublicProjects::BangladeshNationalIdentityCard.compact(value) -> String` | The normalized form that is validated and stored. |
| `PublicProjects::BangladeshNationalIdentityCard.describe(kind) -> String` | A fixed description of an error kind. |
| `PublicProjects::BangladeshNationalIdentityCard::Identifier` | A validated, frozen value: `.parse(value)` or `.new(value)` (raise `Error`), `.try_parse(value)` (returns `nil`), `#value`, `#to_s`; `==`, `eql?`, `hash` and `<=>` use the compact form. |
| `PublicProjects::BangladeshNationalIdentityCard::Error` | Raised by `parse`; `#kind` names the rule (`:characters`, `:length`, `:checksum`, `:date`, `:structure`). Subclass of `ArgumentError`. |
| `PublicProjects::BangladeshNationalIdentityCard::KINDS` | The five error kinds, in order. |

A value that is not a `String` is a programming error, not invalid data: every function raises `TypeError` for it. Input is read as UTF-8: a string in another encoding is converted, and invalid bytes never raise (they are reported as `:characters` like any other character outside the scheme). Full documentation is in the YARD comments (`yard doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the YARD documentation comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Warning-free under `ruby -w`; frozen string literals; ASCII-only character tests (explicit ranges such as `[0-9]`, never `[[:digit:]]`, which accepts other scripts), as the Rust crate's byte tests.
- **Same as Rust.** Results match the Rust crate `bangladesh-national-identity-card` for every input.

## Privacy and security

A national identifier is personal data, and in many countries a sensitive one. Validate it where
it is entered; store it only where it is needed; keep it out of logs, URLs, analytics and error
messages. This package never logs, stores or transmits anything, and its errors carry no part
of the input.

## Limitations

- A valid value is well formed, not necessarily issued, current or belonging to the person who
  presents it. Only the issuing authority can confirm that.
- Only published rules are applied. This scheme publishes no check-digit algorithm, so format rules are all that can be checked.
- Rules follow the scheme as documented in the references below; issuing practice can change.

## Development

```sh
rake test               # unit tests, worked examples and the README examples
ruby -wc lib/**/*.rb     # syntax and warnings
gem build *.gemspec
```

## References

- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))
- [Specification](spec/index.md)
- Lily Design System `bangladesh-national-identity-card-input` and `bangladesh-national-identity-card-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
