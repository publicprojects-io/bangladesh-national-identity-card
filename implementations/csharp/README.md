# PublicProjects.BangladeshNationalIdentityCard

Validate the **National Identity Card Number (NID)** of **Bangladesh** — জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) (বাংলাদেশ (Bāṃlādēśa)) — in C#.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C# twin of the Rust crate [`bangladesh-national-identity-card`](https://github.com/publicprojects-io/bangladesh-national-identity-card/tree/main/implementations/rust): same rules, same results.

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
dotnet add package PublicProjects.BangladeshNationalIdentityCard
```

The package targets .NET 8 or later. Everything is in the `PublicProjects` namespace, under names unique to this identifier, so it can be used alongside the other identifier packages of this family.

## Quick start

```csharp
using PublicProjects;

// A well-formed value passes.
BangladeshNationalIdentityCard.Validate("1234567890"); // null
BangladeshNationalIdentityCard.IsValid("1234567890"); // true

// A malformed value fails with the rule it broke.
BangladeshNationalIdentityCard.Validate("\u00a7234567890"); // BangladeshNationalIdentityCardError.Characters
```

## Tutorial

### 1. Validate what the user typed

```csharp
using PublicProjects;
using Xunit;

var typed = "1234567890";
if (BangladeshNationalIdentityCard.Validate(typed) is null)
{
    // Accept the value.
}
Assert.True(BangladeshNationalIdentityCard.IsValid(typed));
```

### 2. Tell the user what is wrong

```csharp
using PublicProjects;
using Xunit;

static string Message(BangladeshNationalIdentityCardError error) => error switch
{
        BangladeshNationalIdentityCardError.Characters => "This number contains characters that are not allowed.",
        BangladeshNationalIdentityCardError.Length => "This number has the wrong number of characters.",
        BangladeshNationalIdentityCardError.Checksum => "This number looks mistyped: its check digit does not match.",
        BangladeshNationalIdentityCardError.Date => "The date of birth in this number is not a real date.",
        BangladeshNationalIdentityCardError.Structure => "This number does not follow the issuing rules.",
    _ => "This number is not valid.",
};

var error = BangladeshNationalIdentityCard.Validate("\u00a7234567890");
Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
```

### 3. Keep the validated value

```csharp
using PublicProjects;
using Xunit;

static string Record(BangladeshNationalIdentityCard id) => $"stored {id.Value.Length} characters";

var id = BangladeshNationalIdentityCard.Parse("1234567890");
Assert.Equal("1234567890", id.Value);
Assert.Equal("stored 10 characters", Record(id));
```

### 4. Normalize before storing

```csharp
using PublicProjects;
using Xunit;

Assert.Equal("1234567890", BangladeshNationalIdentityCard.Compact("1234567890"));
```

### 5. Check many values at once

```csharp
using PublicProjects;
using Xunit;

string[] inputs = ["1234567890", "\u00a7234567890", ""];
var accepted = inputs.Where(BangladeshNationalIdentityCard.IsValid).ToArray();
Assert.Equal(new[] { "1234567890" }, accepted);

var problems = inputs.Select(BangladeshNationalIdentityCard.Validate).Where(error => error is not null).ToArray();
Assert.Equal(2, problems.Length);
```

### 6. Catch an invalid value

```csharp
using PublicProjects;
using Xunit;

var thrown = Assert.Throws<BangladeshNationalIdentityCardException>(() => BangladeshNationalIdentityCard.Parse("\u00a7234567890"));
Assert.Equal(BangladeshNationalIdentityCardError.Characters, thrown.Error);
Assert.False(BangladeshNationalIdentityCard.TryParse("\u00a7234567890", out _));
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1234567890` | `null` |
| `123456789` | `BangladeshNationalIdentityCardError.Length` |
| `§234567890` | `BangladeshNationalIdentityCardError.Characters` |

## Format

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

## Validation rules

Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `BangladeshNationalIdentityCardError.Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§234567890` |
| `BangladeshNationalIdentityCardError.Length` | too few or too many characters once separators are removed | `123456789` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `BangladeshNationalIdentityCard.Validate(string) : BangladeshNationalIdentityCardError?` | Check a value; on failure, name the rule it broke. |
| `BangladeshNationalIdentityCard.IsValid(string?) : bool` | Check a value when only yes or no matters. |
| `BangladeshNationalIdentityCard.Compact(string) : string` | The normalized form that is validated and stored. |
| `BangladeshNationalIdentityCard` | A validated value: `Parse` (throws), `TryParse`, `Value`, `ToString`, equality; implements `IParsable`. |
| `BangladeshNationalIdentityCardError` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`. |
| `BangladeshNationalIdentityCard.Describe(BangladeshNationalIdentityCardError) : string` | A fixed description of each error kind. |
| `BangladeshNationalIdentityCardException` | Thrown by `Parse`; `Error` names the rule. Extends `FormatException`. |

A null string is a programming error, not invalid data: `Validate`, `Compact` and `Parse` throw `ArgumentNullException`, while `IsValid` and `TryParse` return false. Full documentation is in the XML documentation comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the XML documentation and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Nullable reference types, warnings as errors, and the recommended .NET analyzers; trimming- and AOT-compatible.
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
dotnet test     # unit tests, worked examples and the README examples
dotnet pack -c Release
```

## References

- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))
- [Specification](spec/index.md)
- Lily Design System `bangladesh-national-identity-card-input` and `bangladesh-national-identity-card-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
