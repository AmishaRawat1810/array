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

function filterAbove(array, threshold) {
  const aboveThreshold = [];

  for (let index = 0; index < array.length; index++) {
    if (array[index] > threshold) {
      aboveThreshold.push(array[index]);
    }
  }

  return aboveThreshold;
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

function testFilterAbove(msg, array, threshold, expected) {
  const result = filterAbove(array, threshold);
  consoleMessage(msg, result, expected);
}

function underline(text) {
  return "-".repeat(text.length);
}

function main() {
  testFilterAbove(
    "Range : 01 - 07, Threshold = 3",
    [6, 2, 3, 1, 4, 7],
    3,
    [6, 4, 7]
  );
  testFilterAbove("Range : 01 - 03, Threshold = 4", [1, 2, 3], 4, []);
  testFilterAbove(
    "Range : 10 - 15, Threshold > 5",
    [10, 12, 13, 15],
    7,
    [10, 12, 13, 15]
  );
}

main();