import { describe, it, expect } from 'vitest';
import validators from '../src/utils/validators.js';

const {
    isValidId,
    isValidText,
    isValidEmail,
    isValidBoolean
} = validators;

describe('Validacion de identificadores', () => {

    it('Acepta un identificador entero positivo', () => {
        expect(isValidId(1)).toBe(true);
    });

    it('Rechaza identificadores invalidos', () => {
        expect(isValidId(0)).toBe(false);
        expect(isValidId(-1)).toBe(false);
        expect(isValidId('1')).toBe(false);
        expect(isValidId(1.5)).toBe(false);
        expect(isValidId(2147483648)).toBe(false);
    });

});

describe('Validacion de textos', () => {

    it('Acepta un texto valido', () => {
        expect(isValidText('MiniBlog')).toBe(true);
    });

    it('Rechaza textos vacios y datos incorrectos', () => {
        expect(isValidText('')).toBe(false);
        expect(isValidText('   ')).toBe(false);
        expect(isValidText(123)).toBe(false);
    });

    it('Verifica la longitud maxima del texto', () => {
        expect(isValidText('Hola', 4)).toBe(true);
        expect(isValidText('Hola', 3)).toBe(false);
    });

});

describe('Validacion de correos', () => {

    it('Acepta un correo valido', () => {
        expect(isValidEmail('ana@example.com')).toBe(true);
    });

    it('Rechaza correos invalidos', () => {
        expect(isValidEmail('correo-invalido')).toBe(false);
        expect(isValidEmail('')).toBe(false);
    });

});

describe('Validacion de booleanos', () => {

    it('Acepta valores booleanos', () => {
        expect(isValidBoolean(true)).toBe(true);
        expect(isValidBoolean(false)).toBe(true);
    });

    it('Rechaza valores que no son booleanos', () => {
        expect(isValidBoolean('true')).toBe(false);
        expect(isValidBoolean(1)).toBe(false);
    });

});