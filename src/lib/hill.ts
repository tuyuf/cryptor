import { sanitizeInput, charToNum, numToChar } from './crypto-utils';
import { Matrix, multiplyMatrixVector, getMatrixInverseMod26, determinant, gcd, mod } from './math';

export function encryptHill(text: string, keyMatrix: Matrix): string {
    const sanitizedText = sanitizeInput(text);
    if (!sanitizedText) return '';

    const n = keyMatrix.length;
    if (n !== 2 && n !== 3) {
        throw new Error('Only 2x2 and 3x3 matrices are supported.');
    }

    // Validate matrix invertibility even on encrypt so the user knows if their key is valid for decryption
    const det = mod(determinant(keyMatrix), 26);
    if (det === 0 || gcd(det, 26) !== 1) {
        throw new Error('Key matrix is not invertible mod 26. Please choose a different key.');
    }

    // Pad text if necessary
    let paddedText = sanitizedText;
    while (paddedText.length % n !== 0) {
        paddedText += 'X';
    }

    let result = '';
    for (let i = 0; i < paddedText.length; i += n) {
        const vector: number[] = [];
        for (let j = 0; j < n; j++) {
            vector.push(charToNum(paddedText[i + j]));
        }

        const encryptedVector = multiplyMatrixVector(keyMatrix, vector);
        for (let j = 0; j < n; j++) {
            result += numToChar(encryptedVector[j]);
        }
    }

    return result;
}

export function decryptHill(text: string, keyMatrix: Matrix): string {
    const sanitizedText = sanitizeInput(text);
    if (!sanitizedText) return '';

    const n = keyMatrix.length;
    if (n !== 2 && n !== 3) {
        throw new Error('Only 2x2 and 3x3 matrices are supported.');
    }

    if (sanitizedText.length % n !== 0) {
        throw new Error(`Ciphertext length must be a multiple of ${n} for a ${n}x${n} matrix.`);
    }

    // This will throw if it's not invertible
    const inverseMatrix = getMatrixInverseMod26(keyMatrix);

    let result = '';
    for (let i = 0; i < sanitizedText.length; i += n) {
        const vector: number[] = [];
        for (let j = 0; j < n; j++) {
            vector.push(charToNum(sanitizedText[i + j]));
        }

        const decryptedVector = multiplyMatrixVector(inverseMatrix, vector);
        for (let j = 0; j < n; j++) {
            result += numToChar(decryptedVector[j]);
        }
    }

    return result;
}
