function findIndex(array, element) {
  for (let index = 0; index < array.length; index++) {
    if (array[index] === element) {
      return index;
    }
  }
  return -1;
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

function testFindIndex(msg, array, threshold, expected) {
  const result = findIndex(array, threshold);
  consoleMessage(msg, result, expected);
}

function main() {
  testFindIndex(
    "Element repeatation : 2",
    ["apple", "cake", "tea", "coffee", "tea"],
    "tea",
    2
    );
  testFindIndex("No repeatation", [1, 2, 3], 1, 0);
  testFindIndex("Element not present", [10, 12, 13, 15], 7, -1);
}

main();