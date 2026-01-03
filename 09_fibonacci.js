// Write a function that gives first n elements of fibonacci in an array
// fibonacci(5) => [0, 1, 1, 2, 3]
// do not modify input parameters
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

function fibonacci(limit) {
  let currentTerm = 0;
  let nextTerm = 1;
  const fibonacciSeries = [];

  for (let counter = 0; counter < limit; counter++) {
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

function testFibonacci(msg, array, expected) {
  const result = fibonacci(array);
  consoleMessage(msg, result, expected);
}

function main() {
  testFibonacci("Fibonacci terms : 1 - 5", 5, [0, 1, 1, 2, 3]);
  testFibonacci("Fibonacci terms : 1", 1, [0]);
  testFibonacci("Fibonacci terms : 1", 1, [0]);
}

main();