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
      return "Cannot divide by 0";
    }
    return a / b;
  }
}

let calc = new Calculator();

function doAdd() {
  let n1 = parseInt(document.getElementById("num1").value);
  let n2 = parseInt(document.getElementById("num2").value);
  document.getElementById("result").innerText = calc.add(n1, n2);
}

function doSub() {
  let n1 = parseInt(document.getElementById("num1").value);
  let n2 =parseInt(document.getElementById("num2").value);
  document.getElementById("result").innerText = calc.subtract(n1, n2);
}

function doMul() {
  let n1 = parseInt(document.getElementById("num1").value);
  let n2 = parseInt(document.getElementById("num2").value);
  document.getElementById("result").innerText = calc.multiply(n1, n2);
}

function doDiv() {
  let n1 = parseInt(document.getElementById("num1").value);
  let n2 = parseInt(document.getElementById("num2").value);
  document.getElementById("result").innerText = calc.divide(n1, n2);
}
