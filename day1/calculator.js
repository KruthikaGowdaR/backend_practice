class Calculator {
  constructor() { //this is default constructor
       this.result = 0;
  }
  add(a, b) {
    this.result = a + b;
    return this.result;
  }
  subtract(a, b) {
    this.result = a - b;
    return this.result;
  }
  multiply(a, b) {
    this.result = a * b;
    return this.result;
  }
  divide(a, b) {
    if (b == 0) {
      return "Error: Division by zero is not allowed";
    }
    this.result = a / b;
    return this.result;
  }
}

let calc = new Calculator();

console.log("Addition: "+ calc.add(10, 15));        
console.log("Subtraction: "+calc.subtract(10, 25));
console.log("Multiplication: "+calc.multiply(10, 35)); 
console.log("Division: "+calc.divide(10, 5));     
