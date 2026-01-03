function mapLengths(words) {
  const lengthOfWords = [];
  for (let index = 0; index < words.length; index++) {
    const wordLength = words[index].length;
    lengthOfWords.push(wordLength);
  }

  return lengthOfWords;
}

function consoleMessage(msg, result, expected) {
  const actualFragment = "\nCALCULATED : " + result;
  const expectedFragment = "\nEXPECTED   : " + expected;
  const checkValue = result + '' === expected + '';
  const symbol = checkValue ? "✅ " : "❌ ";
  let message = symbol + msg;

  if (!checkValue) {
    message += actualFragment + expectedFragment;
  }

  console.log(message);
}

function testMapsLength(msg, array1, expected) {
  const result = mapLengths(array1);
  consoleMessage(msg, result, expected);
}

function underline(text) {
  return "-".repeat(text.length);
}

function main() {
  testMapsLength(
    "Combination of 3, 4, 5 letters words",
    ["apple", "cat", "Four"],
    [5, 3, 4]
  );
  testMapsLength("Combination of single letter", ["a", "c", "F"], [1, 1, 1]);
  testMapsLength(
    "Combination of words with letter > 10",
    ["educational", "characteristics", "Fundamental"],
    [11, 15, 11]
  );
}

main();