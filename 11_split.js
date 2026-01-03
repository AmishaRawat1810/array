function split(sentence, delimiter) {
  const sentenceWords = [];
  let start = 0;
  let word = "";
  let delimiterPosition = sentence.indexOf(delimiter);

  while (delimiterPosition !== -1) {
    word = sentence.slice(start, delimiterPosition);
    sentenceWords.push(word);
    start = delimiterPosition + 1;
    delimiterPosition = sentence.indexOf(delimiter, start);
  }

  sentenceWords.push(sentence.slice(start));
  return sentenceWords;
}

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

function testSplit(msg, string, delimiter, expected) {
  const result = split(string, delimiter);

  consoleMessage(msg, result, expected);
}

function underline(text) {
  return "-".repeat(text.length);
}

function splitTest() {
  console.log("Splitting String");
  console.log(underline("Splitting String"));
  testSplit(
    "String with consecutive delimeter",
    "apple",
    "p",
    ["a", "", "le"]
  );
  testSplit("String with space as delimeter", "ab c", " ", ["ab", "c"]);
  testSplit(
    "String with colon as delimeter",
    "hello:hi:hey",
    ":",
    ["hello", "hi", "hey"]
  );
  testSplit(
    "starting with delimiter",
    ",ABCD",
    ",",
    ["", "ABCD"]
  )
  testSplit(
    "ending with delimiter",
    "ABCD,",
    ",",
    ["ABCD", "" ]
  )
  testSplit(
    "starting and ending with delimiter",
    ",ABCD,",
    ",",
    ["","ABCD", "" ]
  )
  testSplit(
    "consecutive delimiter",
    "a,,b",
    ",",
    ["a", "", "b"]
  )
  console.log("\n");
}

function main() {
  splitTest();
}

main();