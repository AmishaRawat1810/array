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

function consoleMessage(msg, result, expected) {
  const actualFragment = "\nCALCULATED : " + result;
  const expectedFragment = "\nEXPECTED   : " + expected;
  const checkValue = result === expected;
  const symbol = checkValue ? "✅ " : "❌ ";
  let message = symbol + msg;

  if (!checkValue) {
    message += actualFragment + expectedFragment;
  }

  console.log(message);
}

function testIncludes(msg, array1, target, expected) {
  const result = includes(array1, target);

  consoleMessage(msg, result, expected);
}

function underline(text) {
  return "-".repeat(text.length);
}

function testCaseOfIncludes() {
  console.log("Simple tests");
  console.log(underline("Simple tests"));

  testIncludes("Target is in array",[1, 2, 3], 2, true);
  testIncludes("Target is not in array",[1, 2, 3], 4, false);
  testIncludes("Array is empty",[], 1, false);
  testIncludes("Nested Array",[1, 2, [2, 4]], [2,4], true);
}

function main() {
  testCaseOfIncludes();
}

main();