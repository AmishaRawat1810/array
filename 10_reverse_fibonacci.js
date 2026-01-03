function islengthEqual(array1, array2) {
  return array1.length === array2.length;
}

function areElementSame(array1, array2) {
  for (let index = 0; index < array1.length; index++) {
    if (array1[index] !== array2[index]) {
      return false;
    }
  }
  return true;
}

function areEqual(array1, array2) {
  return islengthEqual(array1, array2) && areElementSame(array1, array2);
}

function reverseFibonacci(limit) {
  let currentTerm = 0;
  let nextTerm = 1;
  const fibonacciSeries = [];

  for (let counter = limit; counter > 0; counter--) {
    fibonacciSeries.push(currentTerm);
    nextTerm = currentTerm + nextTerm;
    currentTerm = nextTerm - currentTerm;
  }

  return fibonacciSeries;
}

function consoleMessage(msg, result, expected) {
  const actualFragment = "\nCALCULATED : " + result;
  const expectedFragment = "\nEXPECTED   : " + expected;
  const checkValue = areEqual(result, expected);
  const symbol = checkValue ? "✅ " : "❌ ";
  let message = symbol + msg;

  if (!checkValue) {
    message += actualFragment + expectedFragment;
  }

  console.log(message);
}

function testReverseFibonacci(msg, array, expected) {
  const result = reverseFibonacci(array);
  consoleMessage(msg, result, expected);
}

function main() {
  testReverseFibonacci("Fibonacci terms : 1 - 5", 5, [3, 2, 1, 1, 0]);
  testReverseFibonacci("Fibonacci terms : 1", 1, [0]);
  testReverseFibonacci("Fibonacci terms : 1", 1, [0]);
}

main();