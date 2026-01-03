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

function selectOdds(numbers) {
  const oddNumbers = [];

  for (let index = 0; index < numbers.length; index++) {
    if(isOdd(numbers[index])) {
      oddNumbers.push(numbers[index]);
    }
  }
  
  return oddNumbers;
}

function isOdd(term) {
  return term % 2 !== 0;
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

function testSelectOdd(msg, array1, expected) {
  const result = selectOdds(array1);
  
  consoleMessage(msg, result, expected);
}

function main() {
  testSelectOdd("Combination of odd and even", [3, 2, 4, 5, 7], [3, 5, 7]);
  testSelectOdd("Only even terms", [2, 4, 6], []);
  testSelectOdd("Empty array", [], []);
}

main();