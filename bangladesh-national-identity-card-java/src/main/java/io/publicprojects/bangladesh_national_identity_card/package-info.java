/**
 * Validate the National Identity Card Number (NID) of Bangladesh (জাতীয় পরিচয়পত্র নম্বর (Jatiyo Porichoypotro Nombor)).
 *
 * <p>Three lengths are in use: 13 digits on the older laminated cards, 17 digits (the 13-digit number
 * with the four-digit year of birth in front) and 10 digits on the smart card since 2016, nine of
 * them random and the last a check digit whose algorithm is not published. Accept all three
 * lengths.
 *
 * <p>Ten digits (the smart card, since 2016), thirteen (the older laminated card), or seventeen (the
 * thirteen-digit number with the four-digit year of birth in front). The check-digit algorithm is
 * not published.
 *
 * <p>The rules are tried in order and the first one broken is reported:
 *
 * <ul>
 *   <li>{@link ErrorKind#CHARACTERS}: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.</li>
 *   <li>{@link ErrorKind#LENGTH}: too few or too many characters once separators are removed.</li>
 * </ul>
 *
 * <p>Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A
 * value that passes is well formed; it does not prove that the identifier was issued.
 *
 * <p>This package is the Java twin of the Rust crate {@code bangladesh-national-identity-card}: same rules, same error
 * kinds, same worked examples. The contract is in {@code spec/index.md}.
 */
package io.publicprojects.bangladesh_national_identity_card;
