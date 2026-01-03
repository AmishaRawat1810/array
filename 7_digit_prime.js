const prime = [];
const primeSeries = [];
const limit = 100_000_00;
prime[0] = false;
prime[1] = false;

for (let index = 2; index <= limit; index++) {
  prime[index] = true;
}

for (let index = 2; index <= limit; index++) {
  if (prime[index]) {
    primeSeries.push(index);
    for (let term = index * 2; term <= limit; term = term + index) {
      prime[term] = false;
    }
  }
}

for (let index = 0; index < primeSeries.length; index++) {
  console.log(primeSeries[index]);
}