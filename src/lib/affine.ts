import { sanitizeInput, charToNum, numToChar } from './crypto-utils';
import { mod, gcd, modInverse } from './math';

export function encryptAffine(text: string, a: number, b: number): string {
    const sanitizedText = sanitizeInput(text);
    if (!sanitizedText) return '';

    if (gcd(a, 26) !== 1) {
        throw new Error('Multiplier "a" must be coprime with 26.');
    }

    let result = '';
    for (let i = 0; i < sanitizedText.length; i++) {
        const p = charToNum(sanitizedText[i]);
        // E(x) = (ax + b) mod 26
        const c = mod(a * p + b, 26);
        result += numToChar(c);
    }
    return result;
}

export function decryptAffine(text: string, a: number, b: number): string {
    const sanitizedText = sanitizeInput(text);
    if (!sanitizedText) return '';

    if (gcd(a, 26) !== 1) {
        throw new Error('Multiplier "a" must be coprime with 26.');
    }

    const aInv = modInverse(a, 26);
    if (aInv === undefined) {
        throw new Error('Modular inverse of "a" does not exist.');
    }

    let result = '';
    for (let i = 0; i < sanitizedText.length; i++) {
        const c = charToNum(sanitizedText[i]);
        // D(x) = a^-1 (x - b) mod 26
        const p = mod(aInv * (c - b), 26);
        result += numToChar(p);
    }
    return result;
}
