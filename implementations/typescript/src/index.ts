/**
 * # National Identity Card Number (NID) — Bangladesh
 *
 * Validate the National Identity Card Number (NID) of Bangladesh (জাতীয় পরিচয়পত্র নম্বর (Jatiyo
 * Porichoypotro Nombor)).
 *
 * Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number
 * with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of
 * them random and the last a check digit whose algorithm is not published. Accept all three
 * lengths.
 *
 * **Where to find it:** Printed on the National ID card (smart card or laminated card), and asked
 * for to register a SIM card, open a bank account or apply for a passport.
 *
 * | | |
 * |---|---|
 * | Country | Bangladesh (বাংলাদেশ (Bāṃlādēśa)), ISO 3166 code `BD` |
 * | Identifier | National Identity Card Number (NID) |
 * | Native name | জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) |
 * | Check digit | none published; format rules only |
 *
 * ## Format
 *
 * Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number
 * with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of
 * them random and the last a check digit whose algorithm is not published. Accept all three
 * lengths.
 *
 * ## Validation rules
 *
 * Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the
 * thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is
 * not published.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * ## Example
 *
 * ```ts
 * import { validate, BangladeshNationalIdentityCard } from "@publicprojects/bangladesh-national-identity-card-with-typescript";
 *
 * validate("1234567890"); // { valid: true }
 * BangladeshNationalIdentityCard.parse("1234567890").value; // "1234567890"
 * ```
 *
 * This package is the TypeScript twin of the Rust crate `bangladesh-national-identity-card`: same
 * rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @packageDocumentation
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 *
 * - `"Characters"`: reported for a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: reported for too few or too many characters once separators are removed.
 * - `"Checksum"`: never reported by this identifier.
 * - `"Date"`: never reported by this identifier.
 * - `"Structure"`: never reported by this identifier.
 */
export type ErrorKind = "Characters" | "Length" | "Checksum" | "Date" | "Structure";

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. Suitable for a log line or as the basis of a user-facing message; it never contains
 * any part of the input.
 *
 * @example
 * ```ts
 * ERROR_MESSAGES.Checksum; // "the check digit or check letter does not match"
 * ```
 */
export const ERROR_MESSAGES: Readonly<Record<ErrorKind, string>> = Object.freeze({
    Characters: "characters that cannot appear in this identifier",
    Length: "the wrong number of characters",
    Checksum: "the check digit or check letter does not match",
    Date: "an embedded date that is not a real calendar date",
    Structure: "a structural rule of the scheme is broken",
});

/**
 * The result of {@link validate}: valid, or invalid with the first rule broken.
 */
export type ValidationResult =
    | { readonly valid: true }
    | { readonly valid: false; readonly error: ErrorKind };

/**
 * Thrown by {@link BangladeshNationalIdentityCard.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 *
 * @example
 * ```ts
 * try {
 *     BangladeshNationalIdentityCard.parse("§234567890");
 * } catch (error) {
 *     if (error instanceof IdentifierError) error.kind; // "Characters"
 * }
 * ```
 */
export class IdentifierError extends Error {
    /** The rule the value broke. */
    readonly kind: ErrorKind;

    /** @param kind - The rule the value broke. */
    constructor(kind: ErrorKind) {
        super(ERROR_MESSAGES[kind]);
        this.name = "IdentifierError";
        this.kind = kind;
    }
}

/** The one valid result, shared because it carries no data. */
const VALID: ValidationResult = Object.freeze({ valid: true });

/**
 * A value that is not a string is a programming error, not invalid data, so it throws.
 *
 * @throws TypeError when `value` is not a string.
 */
function requireString(value: unknown, name: string): string {
    if (typeof value !== "string") {
        throw new TypeError(`${name}: expected a string, got ${typeof value}`);
    }
    return value;
}

/**
 * Validates a National Identity Card Number (NID) (Bangladesh).
 *
 * Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the
 * thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is
 * not published.
 *
 * The value is first reduced to its {@link compact} form; the rules then run in order and the
 * first one broken is returned. The errors this identifier can report, in that order:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 *
 * @param value - The identifier as typed or stored, with or without separators.
 * @returns `{ valid: true }`, or `{ valid: false, error }` naming the first rule broken. A
 *   valid value is well formed; it is not proof that the identifier was issued.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * validate("1234567890"); // { valid: true }
 * validate("§234567890"); // { valid: false, error: "Characters" }
 * ```
 */
export function validate(value: string): ValidationResult {
    // Separators are removed first, then the identifier's own rules run on what remains.
    const error = validateCompact(compactUnchecked(requireString(value, "validate")));
    return error === null ? VALID : Object.freeze({ valid: false, error });
}

/**
 * True when {@link validate} accepts the identifier. Use it where only a yes or no is needed,
 * such as filtering a list; use {@link validate} when the reason matters.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * isValid("1234567890"); // true
 * isValid(""); // false
 * ```
 */
export function isValid(value: string): boolean {
    return validateCompact(compactUnchecked(requireString(value, "isValid"))) === null;
}

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * {@link validate} calls this first, and {@link BangladeshNationalIdentityCard} stores its result. It never fails on
 * a string: validation, not normalization, decides whether a value is acceptable. Applying it
 * twice gives the same result as applying it once.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * compact("1234567890"); // "1234567890"
 * ```
 */
export function compact(value: string): string {
    return compactUnchecked(requireString(value, "compact"));
}

/**
 * A National Identity Card Number (NID) (Bangladesh) that has passed {@link validate}, held in its
 * {@link compact} form.
 *
 * The constructor is private: the only ways to make one are {@link BangladeshNationalIdentityCard.parse} and
 * {@link BangladeshNationalIdentityCard.tryParse}, and both validate first, so holding a `BangladeshNationalIdentityCard` proves the value
 * is well formed. Two spellings of one identifier give equal values.
 *
 * @example
 * ```ts
 * const id = BangladeshNationalIdentityCard.parse("1234567890");
 * id.value; // "1234567890"
 * String(id); // "1234567890"
 * JSON.stringify({ id }); // "{\"id\":\"1234567890\"}"
 * ```
 */
export class BangladeshNationalIdentityCard {
    readonly #value: string;

    private constructor(value: string) {
        this.#value = value;
    }

    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @param value - The identifier as typed or stored.
     * @returns The validated identifier.
     * @throws {@link IdentifierError} naming the first rule broken; see {@link validate}.
     * @throws TypeError when `value` is not a string.
     *
     * @example
     * ```ts
     * BangladeshNationalIdentityCard.parse("1234567890").value; // "1234567890"
     * ```
     */
    static parse(value: string): BangladeshNationalIdentityCard {
        const normalized = compactUnchecked(requireString(value, "BangladeshNationalIdentityCard.parse"));
        const error = validateCompact(normalized);
        if (error !== null) throw new IdentifierError(error);
        return new BangladeshNationalIdentityCard(normalized);
    }

    /**
     * Like {@link BangladeshNationalIdentityCard.parse}, but returns `undefined` instead of throwing for an invalid
     * value.
     *
     * @param value - The identifier as typed or stored.
     * @throws TypeError when `value` is not a string.
     *
     * @example
     * ```ts
     * BangladeshNationalIdentityCard.tryParse("§234567890"); // undefined
     * ```
     */
    static tryParse(value: string): BangladeshNationalIdentityCard | undefined {
        const normalized = compactUnchecked(requireString(value, "BangladeshNationalIdentityCard.tryParse"));
        return validateCompact(normalized) === null ? new BangladeshNationalIdentityCard(normalized) : undefined;
    }

    /** The identifier in its {@link compact} form. */
    get value(): string {
        return this.#value;
    }

    /** True when both hold the same identifier (compared in {@link compact} form). */
    equals(other: unknown): boolean {
        return other instanceof BangladeshNationalIdentityCard && this.#value === other.#value;
    }

    /** The {@link compact} form, without separators. */
    toString(): string {
        return this.#value;
    }

    /** The {@link compact} form, so `JSON.stringify` writes the identifier as a string. */
    toJSON(): string {
        return this.#value;
    }
}

// ---------------------------------------------------------------------------------------------
// The validator. It receives the compact form and applies the scheme's rules in order,
// returning the first rule broken, or null when every rule passes. It returns exactly what the
// Rust crate's validator returns for the same input.

function validateCompact(s: string): ErrorKind | null {
    // Format only: 10, 13 or 17 digits, one per card generation. No check digit is applied
    // because none is published.
    return checkDigits(s, [10, 13, 17]);
}

/** Separators removed; see the exported `compact`. */
function compactUnchecked(value: string): string {
    return stripSeparators(value);
}

// ---------------------------------------------------------------------------------------------
// Private helpers. Each identifier package carries its own copy of the helpers it uses, so the
// packages share no code and have no runtime dependencies.

/** The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched. */
function stripSeparators(value: string): string {
    return value.replace(/[ .\-/]/g, "");
}

/** True when `s` is non-empty and every character is an ASCII digit. */
function isDigits(s: string): boolean {
    return /^[0-9]+$/.test(s);
}

/**
 * Every character a digit (else `"Characters"`), and one of the allowed lengths (else
 * `"Length"`); `null` when both hold.
 */
function checkDigits(s: string, lengths: readonly number[]): ErrorKind | null {
    if (!isDigits(s)) return "Characters";
    if (!lengths.includes(s.length)) return "Length";
    return null;
}
