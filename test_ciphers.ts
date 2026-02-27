import { encryptVigenere, decryptVigenere } from './src/lib/vigenere';
import { encryptAffine, decryptAffine } from './src/lib/affine';
import { encryptPlayfair, decryptPlayfair } from './src/lib/playfair';
import { encryptHill, decryptHill } from './src/lib/hill';
import { EnigmaMachine, ROTOR_I, ROTOR_II, ROTOR_III, REFLECTOR_B } from './src/lib/enigma';

function assertEqual(actual: any, expected: any, testName: string) {
    if (actual === expected) {
        console.log(`✅ PASS: ${testName}`);
    } else {
        console.error(`❌ FAIL: ${testName}\n   Expected: '${expected}'\n   Actual:   '${actual}'`);
    }
}

function assertThrows(fn: () => void, testName: string) {
    try {
        fn();
        console.error(`❌ FAIL: ${testName}\n   Expected this operation to throw an error, but it succeeded.`);
    } catch (e: any) {
        console.log(`✅ PASS: ${testName} (Threw expected error: ${e.message})`);
    }
}

console.log('\n================ VIGENERE TESTS ================');
assertEqual(encryptVigenere('HELLO', 'KEY'), 'RIJVS', 'Normal Encryption');
assertEqual(decryptVigenere('RIJVS', 'KEY'), 'HELLO', 'Normal Decryption');
assertEqual(encryptVigenere('HI', 'VERYLONGKEY'), 'CM', 'Key Longer Than Plaintext');
assertEqual(encryptVigenere('hello world!', 'k e y'), 'RIJVSUYVJN', 'Non-Alphabet & Lowercase Input Handling');

console.log('\n================ AFFINE TESTS ================');
assertEqual(encryptAffine('HELLO', 5, 8), 'RCLLA', 'Normal Encryption (a=5, b=8)');
assertEqual(decryptAffine('RCLLA', 5, 8), 'HELLO', 'Normal Decryption (a=5, b=8)');
assertThrows(() => encryptAffine('HELLO', 13, 5), 'Encryption expects coprime "a" (a=13)');
assertThrows(() => decryptAffine('HELLO', 13, 5), 'Decryption expects coprime "a" (a=13)');

console.log('\n================ PLAYFAIR TESTS ================');
assertEqual(encryptPlayfair('HELLO', 'KEYWORD'), 'GYIZSC', 'Normal Encryption (Handles double L with X)');
assertEqual(decryptPlayfair('GYIZSC', 'KEYWORD'), 'HELXLO', 'Normal Decryption (Recovers with X)');
assertEqual(encryptPlayfair('JUNGLE', 'KEYWORD'), encryptPlayfair('IUNGLE', 'KEYWORD'), 'J is assimilated into I automatically');

console.log('\n================ HILL TESTS ================');
const mat2x2 = [[3, 3], [2, 5]]; // Valid matrix mod 26
assertEqual(encryptHill('HELP', mat2x2), 'HIAT', '2x2 Matrix Encryption');
assertEqual(decryptHill('HIAT', mat2x2), 'HELP', '2x2 Matrix Decryption');

const mat3x3 = [[6, 24, 1], [13, 16, 10], [20, 17, 15]]; // Valid 3x3 matrix mod 26
assertEqual(encryptHill('HELLO', mat3x3), 'TFJJZX', '3x3 Matrix Encryption (Pads odd lengths with X)');
assertEqual(decryptHill('TFJJZX', mat3x3), 'HELLOX', '3x3 Matrix Decryption');

const detZeroMat = [[2, 4], [3, 6]]; // Determinant is 0
assertThrows(() => decryptHill('HELP', detZeroMat), 'Decryption fails dynamically if Determinant is 0');

const noInverseMat = [[2, 2], [2, 2]]; // Determinant is not coprime to 26
assertThrows(() => decryptHill('HELP', noInverseMat), 'Decryption fails dynamically if no Inverse Matrix mod 26 exists');

console.log('\n================ ENIGMA TESTS ================');
const l = ROTOR_I(); l.setInitialPosition('A'); l.setRingSetting('A');
const m = ROTOR_II(); m.setInitialPosition('A'); m.setRingSetting('A');
const r = ROTOR_III(); r.setInitialPosition('A'); r.setRingSetting('A');
let machine = new EnigmaMachine(l, m, r, REFLECTOR_B());

let enigmaEnc = '';
for (let c of 'HELLOWORLD') enigmaEnc += machine.processChar(c);
assertEqual(enigmaEnc, 'ILBDAAMTAZ', 'Normal Encryption Sequence');

// Reset to decrypt symmetrically
machine.reset();
let enigmaDec = '';
for (let c of enigmaEnc) enigmaDec += machine.processChar(c);
assertEqual(enigmaDec, 'HELLOWORLD', 'Symmetric Decryption Sequence (State Reset Verified)');

console.log('\n✅ All cryptographic tests completed.\n');
