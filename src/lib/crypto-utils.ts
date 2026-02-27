/**
 * Cryptography specific sanitization utilities
 */

/**
 * Standardizes input by capitalizing and stripping out any characters
 * that are not in the standard English alphabet A-Z.
 */
export function sanitizeInput(text: string): string {
    if (!text) return "";
    return text.toUpperCase().replace(/[^A-Z]/g, '');
}

/**
 * Converts a character A-Z to a number 0-25
 */
export function charToNum(c: string): number {
    return c.charCodeAt(0) - 65;
}

/**
 * Converts a number 0-25 to a character A-Z
 */
export function numToChar(n: number): string {
    return String.fromCharCode((n % 26) + 65);
}
