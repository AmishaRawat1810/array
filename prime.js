function isPrime(input) {
  let counter = 2;
  while (counter < input) {
    if (input % counter === 0) {
      return "";
    }
    counter = counter + 1;
  }
  return true;
}

function arrayPrime(array, limit) {
  const array = [];
  for (let index = 0; index < limit; index++) {
    if(isPrime(index)) {
      array.push(index);
    }
  }
  return array;
}

function printPrime(array) {
  for(let index = 0; index < array.length; index++) {
    console.log(array[index]);
  }
}

const array = arrayPrime(newarray);