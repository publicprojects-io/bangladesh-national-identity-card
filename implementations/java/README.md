# bangladesh-national-identity-card-with-java

Validate the **National Identity Card Number (NID)** of **Bangladesh** — জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) (বাংলাদেশ (Bāṃlādēśa)) — in Java.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Java twin of the Rust crate [`bangladesh-national-identity-card`](https://github.com/publicprojects-io/bangladesh-national-identity-card/tree/main/implementations/rust): same rules, same results.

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

Maven:

```xml
<dependency>
  <groupId>io.publicprojects</groupId>
  <artifactId>bangladesh-national-identity-card-with-java</artifactId>
  <version>0.1.0</version>
</dependency>
```

Gradle:

```kotlin
implementation("io.publicprojects:bangladesh-national-identity-card-with-java:0.1.0")
```

The package needs Java 17 or later. Its Java package is `io.publicprojects.bangladesh_national_identity_card` (the JPMS module has the same name), so it can be used alongside the other identifier packages of this family.

## Quick start

```java
import io.publicprojects.bangladesh_national_identity_card.BangladeshNationalIdentityCard;

// A well-formed value passes.
BangladeshNationalIdentityCard.validate("1234567890"); // Optional.empty
BangladeshNationalIdentityCard.isValid("1234567890"); // true

// A malformed value fails with the rule it broke.
BangladeshNationalIdentityCard.validate("\u00a7234567890"); // Optional[CHARACTERS]
```

## Tutorial

### 1. Validate what the user typed

```java
import io.publicprojects.bangladesh_national_identity_card.BangladeshNationalIdentityCard;
import io.publicprojects.bangladesh_national_identity_card.ErrorKind;
import io.publicprojects.bangladesh_national_identity_card.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

String typed = "1234567890";
if (BangladeshNationalIdentityCard.validate(typed).isEmpty()) {
    // Accept the value.
}
assertTrue(BangladeshNationalIdentityCard.isValid(typed));
```

### 2. Tell the user what is wrong

```java
import io.publicprojects.bangladesh_national_identity_card.BangladeshNationalIdentityCard;
import io.publicprojects.bangladesh_national_identity_card.ErrorKind;
import io.publicprojects.bangladesh_national_identity_card.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

java.util.function.Function<ErrorKind, String> message = error -> switch (error) {
        case CHARACTERS -> "This number contains characters that are not allowed.";
        case LENGTH -> "This number has the wrong number of characters.";
        case CHECKSUM -> "This number looks mistyped: its check digit does not match.";
        case DATE -> "The date of birth in this number is not a real date.";
        case STRUCTURE -> "This number does not follow the issuing rules.";
};

Optional<ErrorKind> error = BangladeshNationalIdentityCard.validate("\u00a7234567890");
assertEquals("This number contains characters that are not allowed.", error.map(message).orElse(""));
```

### 3. Keep the validated value

```java
import io.publicprojects.bangladesh_national_identity_card.BangladeshNationalIdentityCard;
import io.publicprojects.bangladesh_national_identity_card.ErrorKind;
import io.publicprojects.bangladesh_national_identity_card.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

BangladeshNationalIdentityCard id = BangladeshNationalIdentityCard.parse("1234567890");
assertEquals("1234567890", id.value());
assertEquals("stored 10 characters", "stored " + id.value().length() + " characters");
```

### 4. Normalize before storing

```java
import io.publicprojects.bangladesh_national_identity_card.BangladeshNationalIdentityCard;
import io.publicprojects.bangladesh_national_identity_card.ErrorKind;
import io.publicprojects.bangladesh_national_identity_card.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

assertEquals("1234567890", BangladeshNationalIdentityCard.compact("1234567890"));
```

### 5. Check many values at once

```java
import io.publicprojects.bangladesh_national_identity_card.BangladeshNationalIdentityCard;
import io.publicprojects.bangladesh_national_identity_card.ErrorKind;
import io.publicprojects.bangladesh_national_identity_card.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

List<String> inputs = List.of("1234567890", "\u00a7234567890", "");
List<String> accepted = inputs.stream().filter(BangladeshNationalIdentityCard::isValid).toList();
assertEquals(List.of("1234567890"), accepted);

long problems = inputs.stream().map(BangladeshNationalIdentityCard::validate).filter(Optional::isPresent).count();
assertEquals(2, problems);
```

### 6. Catch an invalid value

```java
import io.publicprojects.bangladesh_national_identity_card.BangladeshNationalIdentityCard;
import io.publicprojects.bangladesh_national_identity_card.ErrorKind;
import io.publicprojects.bangladesh_national_identity_card.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

IdentifierException thrown = assertThrows(IdentifierException.class, () -> BangladeshNationalIdentityCard.parse("\u00a7234567890"));
assertEquals(ErrorKind.CHARACTERS, thrown.kind());
assertTrue(BangladeshNationalIdentityCard.tryParse("\u00a7234567890").isEmpty());
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1234567890` | `Optional.empty()` |
| `123456789` | `Optional.of(ErrorKind.LENGTH)` |
| `§234567890` | `Optional.of(ErrorKind.CHARACTERS)` |

## Format

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

## Validation rules

Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind.CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§234567890` |
| `ErrorKind.LENGTH` | too few or too many characters once separators are removed | `123456789` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `BangladeshNationalIdentityCard.validate(String) : Optional<ErrorKind>` | Check a value; on failure, name the rule it broke. |
| `BangladeshNationalIdentityCard.isValid(String) : boolean` | Check a value when only yes or no matters. |
| `BangladeshNationalIdentityCard.compact(String) : String` | The normalized form that is validated and stored. |
| `BangladeshNationalIdentityCard` | A validated value: `parse` (throws), `tryParse` (returns `Optional`), `value`, `toString`, `equals`, `hashCode`, `compareTo`. |
| `ErrorKind` | `CHARACTERS`, `LENGTH`, `CHECKSUM`, `DATE`, `STRUCTURE`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `IllegalArgumentException`. |

A null string is a programming error, not invalid data: every method throws `NullPointerException` for it. Full documentation is in the Javadoc.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Javadoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiled with `-Xlint:all -Werror`; the class is final and immutable.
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
mvn verify        # compile with all lint warnings as errors, then run the tests
mvn javadoc:javadoc
```

## References

- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))
- [Specification](spec/index.md)
- Lily Design System `bangladesh-national-identity-card-input` and `bangladesh-national-identity-card-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
