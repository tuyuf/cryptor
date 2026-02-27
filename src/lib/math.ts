/**
 * Core mathematical utilities for classical cryptography
 */

/**
 * Ensures a positive modulo result (x mod n)
 * In JavaScript, -1 % 26 is -1, but we want 25.
 */
export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/**
 * Computes the Greatest Common Divisor (GCD)
 */
export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    let t = b;
    b = a % b;
    a = t;
  }
  return a;
}

/**
 * Calculates the modular multiplicative inverse of a mod m
 * Returns undefined if it doesn't exist (i.e. gcd(a, m) !== 1)
 */
export function modInverse(a: number, m: number): number | undefined {
  a = mod(a, m);
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) {
      return x;
    }
  }
  return undefined;
}

// ==========================================
// Matrix Operations for Hill Cipher
// ==========================================

export type Matrix = number[][];

/**
 * Multiplies an NxN matrix by an N-vector, returning an N-vector modulo 26
 */
export function multiplyMatrixVector(matrix: Matrix, vector: number[]): number[] {
  const n = matrix.length;
  const result: number[] = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      result[i] += matrix[i][j] * vector[j];
    }
    result[i] = mod(result[i], 26);
  }
  return result;
}

/**
 * Multiplies an NxN matrix by an NxN matrix modulo 26
 */
export function multiplyMatrixMatrix(a: Matrix, b: Matrix): Matrix {
  const n = a.length;
  const result: Matrix = Array(n).fill(0).map(() => Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      for (let k = 0; k < n; k++) {
        result[i][j] += a[i][k] * b[k][j];
      }
      result[i][j] = mod(result[i][j], 26);
    }
  }
  return result;
}

/**
 * Calculates the determinant of a 2x2 or 3x3 matrix
 */
export function determinant(m: Matrix): number {
  const n = m.length;
  if (n === 2) {
    return m[0][0] * m[1][1] - m[0][1] * m[1][0];
  }
  if (n === 3) {
    return (
      m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
      m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
      m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
    );
  }
  throw new Error('Only 2x2 and 3x3 matrices are supported');
}

/**
 * Computes the adjugate matrix for 2x2 or 3x3
 */
export function adjugate(m: Matrix): Matrix {
  const n = m.length;
  if (n === 2) {
    return [
      [m[1][1], -m[0][1]],
      [-m[1][0], m[0][0]],
    ];
  }
  if (n === 3) {
    const cofactor: Matrix = Array(3).fill(0).map(() => Array(3).fill(0));
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            const minor: Matrix = [];
            for (let r = 0; r < 3; r++) {
                if (r === i) continue;
                const row: number[] = [];
                for (let c = 0; c < 3; c++) {
                    if (c === j) continue;
                    row.push(m[r][c]);
                }
                minor.push(row);
            }
            const detMinor = minor[0][0] * minor[1][1] - minor[0][1] * minor[1][0];
            cofactor[i][j] = ((i + j) % 2 === 0 ? 1 : -1) * detMinor;
        }
    }
    // Adjugate is the transpose of the cofactor matrix
    const adj: Matrix = Array(3).fill(0).map(() => Array(3).fill(0));
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            adj[i][j] = cofactor[j][i];
        }
    }
    return adj;
  }
  throw new Error('Only 2x2 and 3x3 matrices are supported');
}

/**
 * Returns the modular inverse of a matrix mod 26
 * Throws an Error if not invertible
 */
export function getMatrixInverseMod26(m: Matrix): Matrix {
  const det = mod(determinant(m), 26);
  if (det === 0) {
    throw new Error('Matrix determinant is zero or not invertible (mod 26)');
  }
  
  if (gcd(det, 26) !== 1) {
    throw new Error('Matrix determinant is not coprime with 26, no inverse exists.');
  }

  const invDet = modInverse(det, 26);
  if (invDet === undefined) {
    throw new Error('Matrix inverse does not exist mod 26');
  }

  const adj = adjugate(m);
  const n = m.length;
  const result: Matrix = Array(n).fill(0).map(() => Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      result[i][j] = mod(adj[i][j] * invDet, 26);
    }
  }

  return result;
}
