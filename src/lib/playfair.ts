import { sanitizeInput } from './crypto-utils';

export type PlayfairMatrix = string[][];

/**
 * Standardizes a string for Playfair (uppercase, remove non-chars, replace J with I)
 */
function preparePlayfairString(str: string): string {
    return sanitizeInput(str).replace(/J/g, 'I');
}

/**
 * Generates the 5x5 Playfair matrix given a key.
 */
export function generatePlayfairMatrix(key: string): PlayfairMatrix {
    const preparedKey = preparePlayfairString(key);
    const seen = new Set<string>();
    const flatMatrix: string[] = [];

    // Add key characters first
    for (const char of preparedKey) {
        if (!seen.has(char)) {
            seen.add(char);
            flatMatrix.push(char);
        }
    }

    // Add remaining alphabet (excluding J)
    for (let i = 0; i < 26; i++) {
        const char = String.fromCharCode(i + 65);
        if (char === 'J') continue;
        if (!seen.has(char)) {
            seen.add(char);
            flatMatrix.push(char);
        }
    }

    // Create 5x5 matrix
    const matrix: PlayfairMatrix = [];
    for (let i = 0; i < 5; i++) {
        matrix.push(flatMatrix.slice(i * 5, i * 5 + 5));
    }

    return matrix;
}

/**
 * Creates digraphs from the plaintext, splitting same letters with 'X',
 * and padding with 'X' if odd length.
 */
export function createDigraphs(text: string): string[] {
    const preparedText = preparePlayfairString(text);
    if (!preparedText) return [];

    const digraphs: string[] = [];
    let i = 0;

    while (i < preparedText.length) {
        const char1 = preparedText[i];
        let char2 = (i + 1 < preparedText.length) ? preparedText[i + 1] : 'X';

        if (char1 === char2) {
            char2 = 'X';
            i += 1; // Only consumed one character from the user input
        } else {
            i += 2; // Consumed two chars
        }

        digraphs.push(char1 + char2);
    }

    return digraphs;
}

/**
 * Finds the row and column of a character in the matrix
 */
function findPosition(matrix: PlayfairMatrix, char: string): [number, number] {
    if (char === 'J') char = 'I'; // Failsafe
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            if (matrix[row][col] === char) {
                return [row, col];
            }
        }
    }
    throw new Error(`Character ${char} not found in matrix`);
}

/**
 * Encrypts a single digraph string (e.g., 'HE')
 */
function encryptDigraph(matrix: PlayfairMatrix, digraph: string): string {
    const [r1, c1] = findPosition(matrix, digraph[0]);
    const [r2, c2] = findPosition(matrix, digraph[1]);

    if (r1 === r2) {
        // Same row
        return matrix[r1][(c1 + 1) % 5] + matrix[r2][(c2 + 1) % 5];
    } else if (c1 === c2) {
        // Same column
        return matrix[(r1 + 1) % 5][c1] + matrix[(r2 + 1) % 5][c2];
    } else {
        // Rectangle swap
        return matrix[r1][c2] + matrix[r2][c1];
    }
}

/**
 * Decrypts a single digraph string
 */
function decryptDigraph(matrix: PlayfairMatrix, digraph: string): string {
    const [r1, c1] = findPosition(matrix, digraph[0]);
    const [r2, c2] = findPosition(matrix, digraph[1]);

    if (r1 === r2) {
        // Same row, add 4 to subtract 1 (positive modulo 5)
        return matrix[r1][(c1 + 4) % 5] + matrix[r2][(c2 + 4) % 5];
    } else if (c1 === c2) {
        // Same column
        return matrix[(r1 + 4) % 5][c1] + matrix[(r2 + 4) % 5][c2];
    } else {
        // Rectangle swap
        return matrix[r1][c2] + matrix[r2][c1];
    }
}

export function encryptPlayfair(text: string, key: string): string {
    const matrix = generatePlayfairMatrix(key);
    const digraphs = createDigraphs(text);
    return digraphs.map(d => encryptDigraph(matrix, d)).join('');
}

export function decryptPlayfair(text: string, key: string): string {
    // Assume text is a perfectly valid even-length Playfair ciphertext
    const matrix = generatePlayfairMatrix(key);
    const digraphs = createDigraphs(text); // Failsafe, though ciphertext should already be valid pairs
    return digraphs.map(d => decryptDigraph(matrix, d)).join('');
}
