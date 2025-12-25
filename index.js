// Simple Calculator App
class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      throw new Error('Division by zero is not allowed');
    }
    return a / b;
  }
}

// Export for use in other files
module.exports = Calculator;

// If running directly, demonstrate the calculator
if (require.main === module) {
  const calc = new Calculator();
  console.log('Calculator Demo:');
  console.log(`5 + 3 = ${calc.add(5, 3)}`);
  console.log(`10 - 4 = ${calc.subtract(10, 4)}`);
  console.log(`6 * 7 = ${calc.multiply(6, 7)}`);
  console.log(`15 / 3 = ${calc.divide(15, 3)}`);
}
