import { sanitizeInput, charToNum, numToChar } from './crypto-utils';
import { mod } from './math';

export function encryptVigenere(text: string, key: string): string {
    const sanitizedText = sanitizeInput(text);
    const sanitizedKey = sanitizeInput(key);

    if (!sanitizedText) return '';
    if (!sanitizedKey) throw new Error('Key cannot be empty or non-alphabetical');

    let result = '';
    // According to standard vigenere, we loop through the plaintext and align the key
    for (let i = 0; i < sanitizedText.length; i++) {
        const p = charToNum(sanitizedText[i]);
        const k = charToNum(sanitizedKey[i % sanitizedKey.length]);

        // Ci = (Pi + Ki) mod 26
        const c = mod(p + k, 26);
        result += numToChar(c);
    }

    return result;
}

export function decryptVigenere(text: string, key: string): string {
    const sanitizedText = sanitizeInput(text);
    const sanitizedKey = sanitizeInput(key);

    if (!sanitizedText) return '';
    if (!sanitizedKey) throw new Error('Key cannot be empty or non-alphabetical');

    let result = '';
    for (let i = 0; i < sanitizedText.length; i++) {
        const c = charToNum(sanitizedText[i]);
        const k = charToNum(sanitizedKey[i % sanitizedKey.length]);

        // Pi = (Ci - Ki) mod 26
        const p = mod(c - k, 26);
        result += numToChar(p);
    }

    return result;
}
