# bangladesh-national-identity-card-with-c

Validate the **National Identity Card Number (NID)** of **Bangladesh** — জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) (বাংলাদেশ (Bāṃlādēśa)) — in C.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C twin of the Rust crate [`bangladesh-national-identity-card`](https://github.com/publicprojects-io/bangladesh-national-identity-card/tree/main/implementations/rust): same rules, same results.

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

Copy `include/bangladesh_national_identity_card.h` and `src/bangladesh_national_identity_card.c` into your project, or build the static library:

```sh
make            # build/libbangladesh_national_identity_card.a
make test       # unit tests, worked examples, README examples, and a sanitizer run
```

or with CMake:

```sh
cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
```

The library needs a C11 compiler and nothing else: no allocation in the common case, no global state, no locale. Include it as `#include "bangladesh_national_identity_card.h"`.

## Quick start

```c
#include "bangladesh_national_identity_card.h"

/* A well-formed value passes. */
bangladesh_national_identity_card_validate("1234567890"); /* BANGLADESH_NATIONAL_IDENTITY_CARD_OK */
bangladesh_national_identity_card_is_valid("1234567890"); /* true */

/* A malformed value fails with the rule it broke. */
bangladesh_national_identity_card_validate("§234567890"); /* BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS */
```

## Tutorial

### 1. Validate what the user typed

```c
#include <assert.h>
#include "bangladesh_national_identity_card.h"

void example_validate(void) {
    const char *typed = "1234567890";
    if (bangladesh_national_identity_card_validate(typed) == BANGLADESH_NATIONAL_IDENTITY_CARD_OK) {
        /* Accept the value. */
    }
    assert(bangladesh_national_identity_card_is_valid(typed));
}
```

### 2. Tell the user what is wrong

```c
#include <assert.h>
#include <string.h>
#include "bangladesh_national_identity_card.h"

static const char *message(bangladesh_national_identity_card_result result) {
    switch (result) {
    case BANGLADESH_NATIONAL_IDENTITY_CARD_OK:
        return "";
    case BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS:
        return "This number contains characters that are not allowed.";
    case BANGLADESH_NATIONAL_IDENTITY_CARD_LENGTH:
        return "This number has the wrong number of characters.";
    case BANGLADESH_NATIONAL_IDENTITY_CARD_CHECKSUM:
        return "This number looks mistyped: its check digit does not match.";
    case BANGLADESH_NATIONAL_IDENTITY_CARD_DATE:
        return "The date of birth in this number is not a real date.";
    case BANGLADESH_NATIONAL_IDENTITY_CARD_STRUCTURE:
        return "This number does not follow the issuing rules.";
    }
    return "This number is not valid.";
}

void example_message(void) {
    assert(strcmp(message(bangladesh_national_identity_card_validate("§234567890")), "This number contains characters that are not allowed.") == 0);
}
```

### 3. Keep the validated value

```c
#include <assert.h>
#include <string.h>
#include "bangladesh_national_identity_card.h"

void example_parse(void) {
    bangladesh_national_identity_card_value id;
    if (bangladesh_national_identity_card_parse("1234567890", &id) == BANGLADESH_NATIONAL_IDENTITY_CARD_OK) {
        /* id.compact holds the compact form, ready to store. */
        assert(strcmp(id.compact, "1234567890") == 0);
    }
}
```

### 4. Normalize before storing

```c
#include <assert.h>
#include <string.h>
#include "bangladesh_national_identity_card.h"

void example_compact(void) {
    char out[64];
    /* Returns the length the compact form needs, like snprintf. */
    size_t needed = bangladesh_national_identity_card_compact("1234567890", out, sizeof out);
    assert(needed < sizeof out);
    assert(strcmp(out, "1234567890") == 0);
}
```

### 5. Check many values at once

```c
#include <assert.h>
#include "bangladesh_national_identity_card.h"

void example_many(void) {
    const char *inputs[] = {"1234567890", "§234567890", ""};
    size_t accepted = 0;
    size_t problems = 0;
    for (size_t i = 0; i < sizeof inputs / sizeof inputs[0]; i++) {
        if (bangladesh_national_identity_card_is_valid(inputs[i])) {
            accepted++;
        } else {
            problems++;
        }
    }
    assert(accepted == 1 && problems == 2);
}
```

### 6. Describe an invalid value

```c
#include <assert.h>
#include <string.h>
#include "bangladesh_national_identity_card.h"

void example_describe(void) {
    bangladesh_national_identity_card_result result = bangladesh_national_identity_card_validate("§234567890");
    assert(result == BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS);
    /* The description names the rule; it never contains any part of the input. */
    assert(strcmp(bangladesh_national_identity_card_describe(result), "characters that cannot appear in this identifier") == 0);
}
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1234567890` | `BANGLADESH_NATIONAL_IDENTITY_CARD_OK` |
| `123456789` | `BANGLADESH_NATIONAL_IDENTITY_CARD_LENGTH` |
| `§234567890` | `BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS` |

## Format

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

## Validation rules

Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§234567890` |
| `BANGLADESH_NATIONAL_IDENTITY_CARD_LENGTH` | too few or too many characters once separators are removed | `123456789` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `bangladesh_national_identity_card_result bangladesh_national_identity_card_validate(const char *value)` | Check a value: `BANGLADESH_NATIONAL_IDENTITY_CARD_OK`, or the kind of the first rule it broke. |
| `bool bangladesh_national_identity_card_is_valid(const char *value)` | Check a value when only yes or no matters. |
| `size_t bangladesh_national_identity_card_compact(const char *value, char *out, size_t out_size)` | Write the normalized form that is validated and stored; returns the length it needs, like `snprintf`. |
| `bangladesh_national_identity_card_validate_n`, `bangladesh_national_identity_card_is_valid_n`, `bangladesh_national_identity_card_compact_n` | The same, for a string given by pointer and length (which may hold NUL bytes). |
| `bangladesh_national_identity_card_result bangladesh_national_identity_card_parse(const char *value, bangladesh_national_identity_card_value *out)` | Validate and keep the compact form in a `bangladesh_national_identity_card_value`. |
| `const char *bangladesh_national_identity_card_describe(bangladesh_national_identity_card_result result)` | A short description of the rule, which never contains any part of the input. |
| `bangladesh_national_identity_card_result` | `BANGLADESH_NATIONAL_IDENTITY_CARD_OK` (0), `BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS`, `BANGLADESH_NATIONAL_IDENTITY_CARD_LENGTH`, `BANGLADESH_NATIONAL_IDENTITY_CARD_CHECKSUM`, `BANGLADESH_NATIONAL_IDENTITY_CARD_DATE`, `BANGLADESH_NATIONAL_IDENTITY_CARD_STRUCTURE`. |

Every function is total over NUL-terminated strings, of any length and any bytes, and never reads or writes out of bounds. A `NULL` value is rejected as `BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS` (and compacts to the empty string). Every public symbol starts with `bangladesh_national_identity_card_` or `BANGLADESH_NATIONAL_IDENTITY_CARD_`, so this library links together with the other libraries of its family. Full documentation is in the Doxygen comments of `include/bangladesh_national_identity_card.h`.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Doxygen comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Built with `-std=c11 -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion`, and tested under AddressSanitizer and UndefinedBehaviorSanitizer; byte-level ASCII tests, as the Rust crate's.
- **No allocation in the common case.** The compact form is built in a 256-byte stack buffer; only a compact form longer than that (far beyond any identifier) is built on the heap, so even a very long string gets exactly the Rust crate's answer.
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
make test    # unit tests, worked examples, README examples, sanitizer run
make clean
```

## References

- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))
- [Specification](spec/index.md)
- Lily Design System `bangladesh-national-identity-card-input` and `bangladesh-national-identity-card-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
