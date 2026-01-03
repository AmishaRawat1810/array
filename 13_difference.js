function isArray(x) {
  return typeof x === 'object';
}

function areArraysEqual(array1, array2) {
  if (array1.length !== array2.length) {
    return false;
  }

  for (let index = 0; index < array1.length; index++) {
    if (!areDeepEqual(array1[index], array2[index])) {
      return false;
    }
  }

  return true;
}

function areDeepEqual(array1, array2) {
  if (typeof array1 !== typeof array2) {
    return false;
  }

  if (isArray(array1) && isArray(array2)) {
    return areArraysEqual(array1, array2);
  }

  return array1 === array2;
}

function includes(array, target) {
  for (let index = 0; index < array.length; index++) {
    if (array[index] === target || areDeepEqual(array[index], target)){
      return true;
    }
  }
  return false;
}

function difference(array1, array2) {
  const differentElements = [];

  for (let index = 0; index < array1.length; index++) {
    if (!includes(array2, array1[index])) {
      differentElements.push(array1[index])
    }
  }
  return differentElements;
}

function consoleMessage(msg, result, expected) {
  const actualFragment = "\nCALCULATED : " + result;
  const expectedFragment = "\nEXPECTED   : " + expected;
  const checkValue = result + "" === expected + "";
  const symbol = checkValue ? "✅ " : "❌ ";
  let message = symbol + msg;

  if (!checkValue) {
    message += actualFragment + expectedFragment;
  }

  console.log(message);
}

function testDifference(msg, array1, array2, expected) {
  const result = difference(array1, array2);
  consoleMessage(msg, result, expected);
}

function main() {
  testDifference("First element is different", [1, 2, 3], [2, 3, 4], [1]);
  testDifference(
    "First and last element is different",
    [1, [2], 3],
    [2, 5, 4],
    [1, [2], 3]
  );
}

main();