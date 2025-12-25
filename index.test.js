// Test file for Calculator
const Calculator = require('./index');

describe('Calculator', () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  describe('add', () => {
    test('should add two positive numbers correctly', () => {
      expect(calc.add(2, 3)).toBe(5);
    });

    test('should add negative numbers correctly', () => {
      expect(calc.add(-2, -3)).toBe(-5);
    });

    test('should add zero correctly', () => {
      expect(calc.add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('should subtract two numbers correctly', () => {
      expect(calc.subtract(10, 4)).toBe(6);
    });

    test('should handle negative results', () => {
      expect(calc.subtract(3, 5)).toBe(-2);
    });
  });

  describe('multiply', () => {
    test('should multiply two numbers correctly', () => {
      expect(calc.multiply(6, 7)).toBe(42);
    });

    test('should multiply by zero correctly', () => {
      expect(calc.multiply(5, 0)).toBe(0);
    });

    test('should handle negative numbers', () => {
      expect(calc.multiply(-3, 4)).toBe(-12);
    });
  });

  describe('divide', () => {
    test('should divide two numbers correctly', () => {
      expect(calc.divide(15, 3)).toBe(5);
    });

    test('should handle decimal results', () => {
      expect(calc.divide(7, 2)).toBe(3.5);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => calc.divide(10, 0)).toThrow('Division by zero is not allowed');
    });
  });
});

