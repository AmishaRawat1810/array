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

function testAreEqual(msg, array1, array2, expected) {
  const result = areEqual(array1, array2);

  consoleMessage(msg, result, expected);
}

function main() {
  testAreEqual("Same length, element arrays", [1, 2, 3, 4], [1, 2, 3, 4], true);
  testAreEqual("Different Length arrays", [1, 2, 3], [1, 2, 3, 4], false);
  testAreEqual("Different Length arrays", [1, 2, 3], [1, 3, 2], false);
  testAreEqual("Different end element", [1, 4, 3, 9], [1, 4, 3, 8], false);
  testAreEqual("Only first element is different", [2, 4, 3], [3, 4, 3], false);
  testAreEqual("Both are empty array", [], [], true);
}

main();