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

function reverse(array) {
  const reversedArray = [];
  
  for(let index = array.length - 1; index >= 0; index--) {
    reversedArray.push(array[index]);
  }

  return reversedArray;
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

function testReverse(msg, array1, expected) {
  const result = reverse(array1);
  
  consoleMessage(msg, result, expected);
}

function main() {
  testReverse("3 element array", [1, 2, 3], [3, 2, 1]);
  testReverse("5 element array", [1, 2, 3, 4, 5], [5, 4, 3, 2, 1]);
  testReverse("Empty arrays", [], []);
  testReverse("2 element array", [1, 2], [2, 1]);
}

main();