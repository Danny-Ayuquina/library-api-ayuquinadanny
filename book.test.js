const { calculateFine, isValidBookCode } = require('./book');

describe('Pruebas unitarias para book.js', () => {

    describe('Pruebas para calculateFine()', () => {
        
        test('cálculo correcto: debe retornar la multa correcta multiplicada por 0.50', () => {
            expect(calculateFine(5)).toBe(2.50);
            expect(calculateFine(10)).toBe(5.00);
        });

        test('cero días: debe retornar 0 si los días son 0', () => {
            expect(calculateFine(0)).toBe(0);
        });

        test('número negativo: debe retornar un valor negativo consecuente a la multiplicación', () => {
            // Si bien el endpoint lo bloquea, la función cruda debe hacer el cálculo
            expect(calculateFine(-5)).toBe(-2.50);
        });
        
    });

    describe('Pruebas para isValidBookCode()', () => {
        
        test('código válido: debe retornar true para códigos que cumplen el formato AAA999', () => {
            expect(isValidBookCode('CAS101')).toBe(true);
            expect(isValidBookCode('LIB999')).toBe(true);
        });

        test('código inválido: debe retornar false para formatos incorrectos', () => {
            expect(isValidBookCode('cas101')).toBe(false); // minúsculas
            expect(isValidBookCode('CASA101')).toBe(false); // demasiadas letras
            expect(isValidBookCode('CA101')).toBe(false); // pocas letras
            expect(isValidBookCode('CAS1012')).toBe(false); // demasiados números
            expect(isValidBookCode('123CAS')).toBe(false); // formato al revés
        });

        test('código vacío: debe retornar false si el código está vacío o nulo', () => {
            expect(isValidBookCode('')).toBe(false);
            expect(isValidBookCode(null)).toBe(false);
            expect(isValidBookCode(undefined)).toBe(false);
        });
        
    });

});
