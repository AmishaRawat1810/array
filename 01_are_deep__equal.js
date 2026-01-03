function isArray(x) {
  return typeof x === 'object';
}

function areElementSame(array1, array2) {
  let subResult = true;

  if (array1.length !== array2.length) {
    return false;
  }

  for (let index = 0; index < array1.length; index++) {
    if (isArray(array1[index])) {
      subResult = areElementSame(array1[index], array2[index]);
    }

    if (array1[index] !== array2[index] && !isArray(array1[index])) {
      subResult = false;
    }
  }

  return subResult;
}

function areDeepEqual(array1, array2) {
  if (isArray(array1) !== isArray(array2)) {
    return false;
  }

  return isArray(array1) && areElementSame(array1, array2);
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

function testAreDeepEqual(msg, array1, array2, expected) {
  const result = areDeepEqual(array1, array2);

  consoleMessage(msg, result, expected);
}

function underline(text) {
  return "-".repeat(text.length);
}

function simpleArrayTests() {
  console.log("Simple Array Tests");
  console.log(underline("Simple Array Tests"));
  testAreDeepEqual("Equal arrays", [1, 2, 3, 4], [1, 2, 3, 4], true);
  testAreDeepEqual("Different Length arrays", [1, 2, 3], [1, 2, 3, 4], false);
  testAreDeepEqual("Different Length arrays", [1, 2, 3], [1, 3, 2], false);
  testAreDeepEqual("Different end element", [1, 4, 3, 9], [1, 4, 3, 8], false);
  testAreDeepEqual("Only first term is different", [2, 4, 3], [3, 4, 3], false);
  testAreDeepEqual("Both are empty array", [], [], true);
  console.log("\n");
}

function arrayWithSubArray() {
  console.log("Array with one sub array Tests");
  console.log(underline("Array with one sub array Tests"));
  testAreDeepEqual("Sub arrays : 1 ", [1, [2, 3]], [1, [2, 3]], true);
  testAreDeepEqual("Sub arrays : only empty ", [[[]]], [[[]]], true);
  testAreDeepEqual("Sub arrays : 2", [1, [2, [3]]], [1, [2, [3]]], true);
  testAreDeepEqual("Sub array > 2",
    [1, [2, [3]], [3]],
    [1, [2, [3]], [3]],
    true
  );
  testAreDeepEqual(
    "Nested empty sub array",
    [[2, [3, " "], [[]], [3]]],
    [[2, [3, " "], [[]]], [3]],
    false
  );
  testAreDeepEqual(
    "Nested empty sub array",
    [2, [3], [[]]],
    [2, [3], [[]]],
    true
  );
  testAreDeepEqual("4 term array", [[2, [3]], [3]], [[2, [3]], [3], 1], false);
  testAreDeepEqual("array > 3", [[2, [3]], [3], 1], [[2, [3]], [3], 0], false);
  console.log("\n");
}

function invalidCases() {
  console.log("Invalid cases");
  console.log(underline("Invalid cases"));
  testAreDeepEqual("Invalid : String as input", "abc", ['a', 'b', 'c'], false);
  testAreDeepEqual(
    "Invalid : String as input",
    "abc, b",
    ['a', 'b', 'c'],
    false
  );
  testAreDeepEqual("Invalid : Both are string", "hello", "hello", false);
  testAreDeepEqual("Invalid : array and string", ["a", "b", "c"], "abc", false);
  console.log("\n");
}

function main() {
  simpleArrayTests();
  arrayWithSubArray();
  invalidCases();
}

main();