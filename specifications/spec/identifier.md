---
title: "Identifier: National Identity Card Number (NID) (Bangladesh)"
identifier: bangladesh-national-identity-card
version: 0.1.1
status: accepted
---

# Identifier: National Identity Card Number (NID) (Bangladesh)

| | |
|---|---|
| Country | Bangladesh |
| Country (native) | বাংলাদেশ (Bāṃlādēśa) |
| ISO 3166 code | `BD` |
| Identifier | National Identity Card Number (NID) |
| Native name | জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length` |

## Description

Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of them random and the last a check digit whose algorithm is not published. Accept all three lengths.

## Where it is found

Printed on the National ID card (smart card or laminated card), and asked for to register a SIM card, open a bank account or apply for a passport.

## Validation is not verification

A value that passes `validate` is well formed. Only the issuing authority can say whether it was
issued, whether it is current, and to whom it belongs.

## References

- [National identity card (Bangladesh)](https://en.wikipedia.org/wiki/National_identity_card_(Bangladesh))
- Lily Design System `bangladesh-national-identity-card-input` and `bangladesh-national-identity-card-view` components, whose documented format
  and validator the family follows.
- The reference implementation, the Rust crate [`bangladesh-national-identity-card`](https://github.com/publicprojects-io/bangladesh-national-identity-card/tree/main/implementations/rust).
