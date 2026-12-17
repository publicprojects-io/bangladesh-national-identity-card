# bangladesh-national-identity-card-with-php

Validate the **National Identity Card Number (NID)** of **Bangladesh** — জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) (বাংলাদেশ (Bāṃlādēśa)) — in PHP.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The PHP twin of the Rust crate [`bangladesh-national-identity-card`](https://github.com/publicprojects-io/bangladesh-national-identity-card/tree/main/implementations/rust): same rules, same results.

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
composer require publicprojects/bangladesh-national-identity-card-with-php
```

The package needs PHP 8.1 or later and no extension beyond the core. Its namespace is `PublicProjects\BangladeshNationalIdentityCard`, so it can be used alongside the other identifier packages of this family.

## Quick start

```php
use PublicProjects\BangladeshNationalIdentityCard\BangladeshNationalIdentityCard;

// A well-formed value passes.
BangladeshNationalIdentityCard::validate('1234567890'); // null
BangladeshNationalIdentityCard::isValid('1234567890'); // true

// A malformed value fails with the rule it broke.
BangladeshNationalIdentityCard::validate('§234567890'); // ErrorKind::Characters
```

## Tutorial

### 1. Validate what the user typed

```php
use PublicProjects\BangladeshNationalIdentityCard\BangladeshNationalIdentityCard;

$typed = '1234567890';
if (BangladeshNationalIdentityCard::validate($typed) === null) {
    // Accept the value.
    echo "accepted\n";
}

// Prints:
// accepted
```

### 2. Tell the user what is wrong

```php
use PublicProjects\BangladeshNationalIdentityCard\BangladeshNationalIdentityCard;
use PublicProjects\BangladeshNationalIdentityCard\ErrorKind;

$message = fn (ErrorKind $error): string => match ($error) {
    ErrorKind::Characters => 'This number contains characters that are not allowed.',
    ErrorKind::Length => 'This number has the wrong number of characters.',
    ErrorKind::Checksum => 'This number looks mistyped: its check digit does not match.',
    ErrorKind::Date => 'The date of birth in this number is not a real date.',
    ErrorKind::Structure => 'This number does not follow the issuing rules.',
};

$error = BangladeshNationalIdentityCard::validate('§234567890');
if ($error !== null) {
    echo $message($error), "\n";
}

// Prints:
// This number contains characters that are not allowed.
```

### 3. Keep the validated value

```php
use PublicProjects\BangladeshNationalIdentityCard\BangladeshNationalIdentityCard;

$id = BangladeshNationalIdentityCard::parse('1234567890');
echo $id, "\n";
echo 'stored ', strlen($id->value()), " characters\n";

// Prints:
// 1234567890
// stored 10 characters
```

### 4. Normalize before storing

```php
use PublicProjects\BangladeshNationalIdentityCard\BangladeshNationalIdentityCard;

echo BangladeshNationalIdentityCard::compact('1234567890'), "\n";

// Prints:
// 1234567890
```

### 5. Check many values at once

```php
use PublicProjects\BangladeshNationalIdentityCard\BangladeshNationalIdentityCard;

$inputs = ['1234567890', '§234567890', ''];
$accepted = array_values(array_filter($inputs, BangladeshNationalIdentityCard::isValid(...)));
$problems = count($inputs) - count($accepted);
echo count($accepted), ' ', $problems, "\n";

// Prints:
// 1 2
```

### 6. Catch an invalid value

```php
use PublicProjects\BangladeshNationalIdentityCard\BangladeshNationalIdentityCard;
use PublicProjects\BangladeshNationalIdentityCard\IdentifierException;

try {
    BangladeshNationalIdentityCard::parse('§234567890');
} catch (IdentifierException $e) {
    echo $e->kind()->name, "\n";
    echo $e->getMessage(), "\n";
}
echo BangladeshNationalIdentityCard::tryParse('§234567890') === null ? 'null' : 'parsed', "\n";

// Prints:
// Characters
// characters that cannot appear in this identifier
// null
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1234567890` | `null` |
| `123456789` | `ErrorKind::Length` |
| `§234567890` | `ErrorKind::Characters` |

## Format

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

## Validation rules

Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind::Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§234567890` |
| `ErrorKind::Length` | too few or too many characters once separators are removed | `123456789` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `BangladeshNationalIdentityCard::validate(string $value): ?ErrorKind` | Check a value; on failure, name the rule it broke. |
| `BangladeshNationalIdentityCard::isValid(string $value): bool` | Check a value when only yes or no matters. |
| `BangladeshNationalIdentityCard::compact(string $value): string` | The normalized form that is validated and stored. |
| `BangladeshNationalIdentityCard` | A validated value: `parse` (throws), `tryParse` (returns `null`), `value`, `__toString`, `equals`, `jsonSerialize`. |
| `ErrorKind` | A string-backed enum: `Characters`, `Length`, `Checksum`, `Date`, `Structure`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `InvalidArgumentException`. |

Every method takes a `string` under `declare(strict_types=1)`; a non-string is a `TypeError`, not invalid data. Full documentation is in the PHPDoc comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the PHPDoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** `declare(strict_types=1)` in every file; checked by PHPStan at its highest level; the class is final and immutable.
- **Bytes, like Rust.** PHP strings are bytes, as Rust's are, so the validator reads them byte by byte with ASCII-only tests; no `mbstring` needed.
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
composer install
vendor/bin/phpunit   # unit tests, worked examples and the README examples
```

## References

- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))
- [Specification](spec/index.md)
- Lily Design System `bangladesh-national-identity-card-input` and `bangladesh-national-identity-card-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
