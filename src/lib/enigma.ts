import { charToNum, numToChar, sanitizeInput } from './crypto-utils';
import { mod } from './math';

export class Rotor {
    wiring: string;
    notch: string;
    position: number;
    ringSetting: number;
    initialPosition: number;

    constructor(wiring: string, notch: string, ringSettingChar: string, initialPosChar: string) {
        this.wiring = wiring;
        this.notch = notch;
        this.ringSetting = charToNum(ringSettingChar);
        this.position = charToNum(initialPosChar);
        this.initialPosition = this.position;
    }

    reset() {
        this.position = this.initialPosition;
    }

    setRingSetting(char: string) {
        this.ringSetting = charToNum(char);
    }

    setInitialPosition(char: string) {
        this.position = charToNum(char);
        this.initialPosition = this.position;
    }

    step() {
        this.position = mod(this.position + 1, 26);
    }

    isAtNotch(): boolean {
        return this.notch.includes(numToChar(this.position));
    }

    forward(c: number): number {
        // Current shift relative to ring setting
        const shift = mod(this.position - this.ringSetting, 26);
        // Letter entering the rotor
        const contactIndex = mod(c + shift, 26);
        // Find the wired output character
        const mappedChar = this.wiring[contactIndex];
        // Convert back to index and un-shift
        const mappedIndex = charToNum(mappedChar);
        return mod(mappedIndex - shift, 26);
    }

    backward(c: number): number {
        const shift = mod(this.position - this.ringSetting, 26);
        // Expected character on the wire
        const contactChar = numToChar(mod(c + shift, 26));
        // Find where this character is in the wiring string
        const wireIndex = this.wiring.indexOf(contactChar);
        return mod(wireIndex - shift, 26);
    }
}

export class Reflector {
    wiring: string;

    constructor(wiring: string) {
        this.wiring = wiring;
    }

    reflect(c: number): number {
        const char = this.wiring[c];
        return charToNum(char);
    }
}

// Standard historical setups
export const ROTOR_I = () => new Rotor('EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'Q', 'A', 'A');
export const ROTOR_II = () => new Rotor('AJDKSIRUXBLHWTMCQGZNPYFVOE', 'E', 'A', 'A');
export const ROTOR_III = () => new Rotor('BDFHJLCPRTXVZNYEIWGAKMUSQO', 'V', 'A', 'A');

export const REFLECTOR_B = () => new Reflector('YRUHQSLDPXNGOKMIEBFZCWVJAT');

export class EnigmaMachine {
    leftRotor: Rotor;
    middleRotor: Rotor;
    rightRotor: Rotor;
    reflector: Reflector;

    constructor(left: Rotor, middle: Rotor, right: Rotor, reflector: Reflector) {
        this.leftRotor = left;
        this.middleRotor = middle;
        this.rightRotor = right;
        this.reflector = reflector;
    }

    reset() {
        this.leftRotor.reset();
        this.middleRotor.reset();
        this.rightRotor.reset();
    }

    stepRotors() {
        // Historical Double-Stepping Mechanism
        // If middle rotor is at its notch, it steps itself AND the left rotor steps.
        // If right rotor is at its notch, the middle rotor steps.
        // The right rotor ALWAYS steps.

        // Check notches before any stepping occurs
        const middleAtNotch = this.middleRotor.isAtNotch();
        const rightAtNotch = this.rightRotor.isAtNotch();

        if (middleAtNotch) {
            this.leftRotor.step();
            this.middleRotor.step(); // Double step! middle steps again
        } else if (rightAtNotch) {
            this.middleRotor.step();
        }

        this.rightRotor.step();
    }

    processChar(char: string): string {
        const cNum = charToNum(char);

        // 1. Step rotors
        this.stepRotors();

        // 2. Pass forward through rotors
        let c = cNum;
        c = this.rightRotor.forward(c);
        c = this.middleRotor.forward(c);
        c = this.leftRotor.forward(c);

        // 3. Reflect
        c = this.reflector.reflect(c);

        // 4. Pass backward through rotors
        c = this.leftRotor.backward(c);
        c = this.middleRotor.backward(c);
        c = this.rightRotor.backward(c);

        return numToChar(c);
    }

    process(text: string): string {
        const sanitized = sanitizeInput(text);
        let result = '';
        for (const char of sanitized) {
            result += this.processChar(char);
        }
        return result;
    }
}
