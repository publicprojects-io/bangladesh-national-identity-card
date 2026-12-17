import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { BangladeshNationalIdentityCard, compact, ERROR_MESSAGES, IdentifierError, isValid, validate } from "../src/index.js";

/** @typedef {import("../src/index.js").ValidationResult} ValidationResult */

/**
 * Every worked example in spec/index.md, with its documented result.
 *
 * @type {ReadonlyArray<readonly [string, ValidationResult]>}
 */
const WORKED = [
    ["1234567890", { valid: true }],
    ["123456789", { valid: false, error: "Length" }],
    ["§234567890", { valid: false, error: "Characters" }],
];

describe("@publicprojects/bangladesh-national-identity-card-with-javascript", () => {
    test("the documented example is valid, and every constructor agrees with validate", () => {
        assert.deepEqual(validate("1234567890"), { valid: true });
        assert.equal(isValid("1234567890"), true);
        const id = BangladeshNationalIdentityCard.parse("1234567890");
        assert.equal(id.value, compact("1234567890"));
        assert.equal(id.value, "1234567890");
        assert.equal(String(id), id.value);
        assert.equal(JSON.parse(JSON.stringify(id)), id.value);
        assert.equal(BangladeshNationalIdentityCard.tryParse("1234567890")?.equals(id), true);
        assert.equal(BangladeshNationalIdentityCard.parse(compact("1234567890")).equals(id), true);
        assert.equal(id.equals(null), false);
        assert.equal(id.equals(undefined), false);
        assert.equal(id.equals(id.value), false);
        assert.equal(id.equals({}), false);
    });

    for (const [value, expected] of WORKED) {
        test(`worked example ${JSON.stringify(value)}`, () => {
            assert.deepEqual(validate(value), expected);
            assert.equal(isValid(value), expected.valid);
            if (expected.valid) {
                assert.equal(BangladeshNationalIdentityCard.parse(value).value, compact(value));
            } else {
                assert.throws(() => BangladeshNationalIdentityCard.parse(value), { name: "IdentifierError", kind: expected.error });
                assert.equal(BangladeshNationalIdentityCard.tryParse(value), undefined);
            }
        });
    }

    test("compact is idempotent, and validating a value or its compact form agrees", () => {
        for (const [value] of WORKED) {
            const once = compact(value);
            assert.equal(compact(once), once);
            assert.deepEqual(validate(once), validate(value));
        }
    });

    test("validation is total: no string throws", () => {
        const example = [..."1234567890"];
        for (let i = 0; i < example.length; i++) {
            for (const replacement of ["é", "€", "𝟘", "\u0000", "a", "Z", "-", " "]) {
                const chars = [...example];
                chars[i] = replacement;
                assert.doesNotThrow(() => validate(chars.join("")));
                assert.doesNotThrow(() => compact(chars.join("")));
            }
        }
        for (let i = 0; i + 1 < example.length; i++) {
            for (const replacement of ["é", "ß", "Ñ", "𝟘"]) {
                const chars = [...example];
                chars.splice(i, 2, replacement);
                assert.doesNotThrow(() => validate(chars.join("")));
            }
        }
        for (let n = 0; n < 40; n++) {
            for (const c of ["0", "9", "A", "é", "€", "§"]) {
                assert.doesNotThrow(() => validate(c.repeat(n)));
            }
        }
        // A lone surrogate is a JavaScript string too.
        assert.doesNotThrow(() => validate("\ud800" + "1234567890"));
    });

    test("errors name the rule and never echo the input", () => {
        assert.deepEqual(validate("§234567890"), { valid: false, error: "Characters" });
        assert.throws(() => BangladeshNationalIdentityCard.parse("§234567890"), IdentifierError);
        try {
            BangladeshNationalIdentityCard.parse("§234567890");
            assert.fail("expected an IdentifierError");
        } catch (error) {
            assert.ok(error instanceof IdentifierError);
            assert.equal(error.kind, "Characters");
            assert.equal(error.message, ERROR_MESSAGES.Characters);
            assert.equal(error.message.includes("§"), false);
        }
        assert.equal(BangladeshNationalIdentityCard.tryParse("§234567890"), undefined);
        assert.equal(ERROR_MESSAGES.Checksum, "the check digit or check letter does not match");
        assert.equal(Object.isFrozen(ERROR_MESSAGES), true);
    });

    test("a value that is not a string is a programming error", () => {
        // @ts-expect-error: a number is not a string.
        assert.throws(() => validate(42), { name: "TypeError", message: /^validate:/ });
        // @ts-expect-error: a number is not a string.
        assert.throws(() => isValid(42), { name: "TypeError", message: /^isValid:/ });
        // @ts-expect-error: null is not a string.
        assert.throws(() => compact(null), { name: "TypeError", message: /^compact:/ });
        // @ts-expect-error: undefined is not a string.
        assert.throws(() => BangladeshNationalIdentityCard.parse(undefined), { name: "TypeError", message: /^BangladeshNationalIdentityCard\.parse:/ });
        // @ts-expect-error: undefined is not a string.
        assert.throws(() => BangladeshNationalIdentityCard.tryParse(undefined), { name: "TypeError", message: /^BangladeshNationalIdentityCard\.tryParse:/ });
    });

    test("the constructor is private", () => {
        // @ts-expect-error: the constructor is private.
        assert.throws(() => new BangladeshNationalIdentityCard(Symbol("BangladeshNationalIdentityCard"), "1234567890"), TypeError);
    });
});

describe("@publicprojects/bangladesh-national-identity-card-with-javascript: scheme-specific cases", () => {
    test("covers worked cases", () => {
        assert.deepEqual(validate("123456789"), { valid: false, error: "Length" });
    });
});
