function findLastIndex(array, element) {
  for (let index = array.length - 1; index >= 0; index--) {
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

function testFindLastIndex(msg, array, threshold, expected) {
  const result = findLastIndex(array, threshold);
  consoleMessage(msg, result, expected);
}

function main() {
  testFindLastIndex(
    "Element repeatation : 2",
    ["apple", "cake", "tea", "coffee", "tea"],
    "tea",
    4
  );
  testFindLastIndex("No repeatation", [1, 2, 3], 1, 0);
  testFindLastIndex("Last element", [1, 2, 3, 1], 1, 3);
  testFindLastIndex("Element not present", [10, 12, 13, 15], 7, -1);
}

main();