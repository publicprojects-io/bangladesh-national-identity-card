---
title: "Format: National Identity Card Number (NID) (Bangladesh)"
identifier: bangladesh-national-identity-card
version: 0.1.0
status: accepted
---

# Format: National Identity Card Number (NID) (Bangladesh)

## Written format

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

## Rules in brief

Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is not published.

The rules are defined exactly, and in order, in [algorithm.md](algorithm.md).

## Normalization

`compact(value)` returns the form that is validated and stored.

The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.

Precisely: every space (U+0020), full stop `.`, hyphen-minus `-` and solidus `/` is removed, wherever it appears; every other character, including other whitespace, letters of any case and non-ASCII characters, is kept in order. See [`strip_separators`](algorithm.md#strip_separators).

`compact` is total (it returns for every string and never fails) and idempotent
(`compact(compact(x)) == compact(x)`). It decides nothing: whether the value is acceptable is
decided by `validate`, which reads `compact(value)`.

| Example | Input | `compact(input)` |
|---|---|---|
| [CV-1](test-vectors.md#cv-1) | `1234567890` | `1234567890` |

## Example

`1234567890` is valid; its compact form is `1234567890`.
