/**
 * @file bangladesh_national_identity_card.h
 * @brief Validate the National Identity Card Number (NID) of Bangladesh (জাতীয় পরিচয়পত্র নম্বর
 *     (Jatiyo Porichoypotro Nombor)).
 *
 * Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number
 * with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of
 * them random and the last a check digit whose algorithm is not published. Accept all three
 * lengths.
 *
 * Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the
 * thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is
 * not published.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS: a character outside the identifier's alphabet,
 *   such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - BANGLADESH_NATIONAL_IDENTITY_CARD_LENGTH: too few or too many characters once separators are
 *   removed.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * Strings are NUL-terminated and read as bytes (UTF-8), exactly as the Rust crate reads its
 * &str. Every function is total: it returns for any string of any length and any bytes, never
 * reads or writes out of bounds, and keeps no state, so it is safe to call from any thread.
 *
 * This library is the C twin of the Rust crate bangladesh-national-identity-card: same rules, same
 * error kinds, same worked examples. The contract is in spec/index.md.
 */
#ifndef BANGLADESH_NATIONAL_IDENTITY_CARD_H
#define BANGLADESH_NATIONAL_IDENTITY_CARD_H

#include <stdbool.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

/**
 * The result of validation: BANGLADESH_NATIONAL_IDENTITY_CARD_OK, or why the identifier failed
 * (which rule it broke).
 *
 * The error kinds are the same in every identifier library of this family, and match the Rust
 * crates' Error variants. Describe one with bangladesh_national_identity_card_describe(); the
 * description never contains any part of the input, so it is safe to log.
 */
typedef enum bangladesh_national_identity_card_result {
    /** Every rule passes: the value is well formed. */
    BANGLADESH_NATIONAL_IDENTITY_CARD_OK = 0,
    /**
     * Characters: Characters that cannot appear in this identifier. For this identifier: a
     * character outside the identifier's alphabet, such as a letter where only digits belong, a
     * lower-case letter, or a symbol.
     */
    BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS = 1,
    /**
     * Length: The wrong number of characters. For this identifier: too few or too many characters
     * once separators are removed.
     */
    BANGLADESH_NATIONAL_IDENTITY_CARD_LENGTH = 2,
    /**
     * Checksum: The check digit or check letter does not match. Never reported by this identifier;
     * it exists so that every identifier package has the same error kinds.
     */
    BANGLADESH_NATIONAL_IDENTITY_CARD_CHECKSUM = 3,
    /**
     * Date: An embedded date of birth that is not a real calendar date. Never reported by this
     * identifier; it exists so that every identifier package has the same error kinds.
     */
    BANGLADESH_NATIONAL_IDENTITY_CARD_DATE = 4,
    /**
     * Structure: Another structural rule of the scheme (an unassigned prefix, a reserved block, an
     * impossible serial). Never reported by this identifier; it exists so that every identifier
     * package has the same error kinds.
     */
    BANGLADESH_NATIONAL_IDENTITY_CARD_STRUCTURE = 5,
} bangladesh_national_identity_card_result;

/**
 * The size of bangladesh_national_identity_card_value::compact: longer than the compact form of any
 * valid value.
 */
#define BANGLADESH_NATIONAL_IDENTITY_CARD_VALUE_CAPACITY 64

/**
 * A National Identity Card Number (NID) (Bangladesh) that has passed
 * bangladesh_national_identity_card_validate(), held in its compact form. Make one with
 * bangladesh_national_identity_card_parse(); two spellings of one identifier give equal compact
 * strings (compare them with strcmp).
 */
typedef struct bangladesh_national_identity_card_value {
    /** The compact form, NUL-terminated. */
    char compact[BANGLADESH_NATIONAL_IDENTITY_CARD_VALUE_CAPACITY];
} bangladesh_national_identity_card_value;

/**
 * Validates a National Identity Card Number (NID) (Bangladesh). The value is first reduced to its
 * compact form (see bangladesh_national_identity_card_compact()); the rules then run in order and
 * the first one broken is returned. A passing value is well formed; it is not proof that the
 * identifier was issued.
 *
 * @param value A NUL-terminated string, read as UTF-8 bytes. NULL is rejected as
 *              BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS.
 * @return BANGLADESH_NATIONAL_IDENTITY_CARD_OK when every rule passes, otherwise the kind of the
 *     first rule broken.
 */
bangladesh_national_identity_card_result bangladesh_national_identity_card_validate(const char *value);

/**
 * True when bangladesh_national_identity_card_validate() returns
 * BANGLADESH_NATIONAL_IDENTITY_CARD_OK.
 *
 * @param value A NUL-terminated string, or NULL (which is not valid).
 */
bool bangladesh_national_identity_card_is_valid(const char *value);

/**
 * As bangladesh_national_identity_card_validate(), for a string given by its bytes and length
 * rather than NUL-terminated, so
 * it may contain NUL bytes (which no identifier allows).
 *
 * @param value  The bytes of the string; NULL is rejected as
 *               BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS.
 * @param length The number of bytes.
 */
bangladesh_national_identity_card_result bangladesh_national_identity_card_validate_n(const char *value, size_t length);

/**
 * True when bangladesh_national_identity_card_validate_n() returns
 * BANGLADESH_NATIONAL_IDENTITY_CARD_OK.
 *
 * @param value  The bytes of the string, or NULL (which is not valid).
 * @param length The number of bytes.
 */
bool bangladesh_national_identity_card_is_valid_n(const char *value, size_t length);

/**
 * Writes the form that is validated and stored. The identifier with its separators (space, dot,
 * dash, slash) removed; nothing else is touched. It never fails: validation, not normalization,
 * decides whether a value is acceptable. Applying it twice gives the same result as applying it
 * once.
 *
 * It behaves like snprintf: it returns the length of the whole compact form (without the NUL)
 * and, when out_size is not zero, writes as much of it as fits in out_size - 1 bytes followed by
 * a NUL. The result was cut short exactly when the return value is out_size or more; a cut may
 * fall inside a multi-byte character. Nothing is written when out_size is zero.
 *
 * @param value    A NUL-terminated string; NULL compacts to the empty string.
 * @param out      The buffer to write to; may be NULL (nothing is written).
 * @param out_size The size of out in bytes.
 * @return The length of the compact form, which may be more than out_size - 1.
 */
size_t bangladesh_national_identity_card_compact(const char *value, char *out, size_t out_size);

/**
 * As bangladesh_national_identity_card_compact(), for a string given by its bytes and length rather
 * than NUL-terminated. A NUL
 * byte in the value is kept in the compact form like any other non-separator byte, so use the
 * returned length rather than strlen on the result.
 *
 * @param value    The bytes of the string; NULL compacts to the empty string.
 * @param length   The number of bytes.
 * @param out      The buffer to write to; may be NULL (nothing is written).
 * @param out_size The size of out in bytes.
 * @return The length of the compact form, which may be more than out_size - 1.
 */
size_t bangladesh_national_identity_card_compact_n(const char *value, size_t length, char *out, size_t out_size);

/**
 * Validates the value as bangladesh_national_identity_card_validate() does and, when it is valid,
 * keeps its compact form.
 *
 * @param value A NUL-terminated string, or NULL (rejected as
 *              BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS).
 * @param out   Receives the compact form when the result is BANGLADESH_NATIONAL_IDENTITY_CARD_OK,
 *              and the empty string
 *              otherwise; NULL is rejected as BANGLADESH_NATIONAL_IDENTITY_CARD_CHARACTERS.
 * @return The same result as bangladesh_national_identity_card_validate().
 */
bangladesh_national_identity_card_result bangladesh_national_identity_card_parse(const char *value, bangladesh_national_identity_card_value *out);

/**
 * A short lower-case description of a result, the same text as the Rust crate's Display for
 * the matching Error (and "valid" for BANGLADESH_NATIONAL_IDENTITY_CARD_OK). It never contains any
 * part of the input.
 *
 * @param result A bangladesh_national_identity_card_result value.
 * @return A static string; "unknown result" for a value outside the enum.
 */
const char *bangladesh_national_identity_card_describe(bangladesh_national_identity_card_result result);

#ifdef __cplusplus
}
#endif

#endif /* BANGLADESH_NATIONAL_IDENTITY_CARD_H */
