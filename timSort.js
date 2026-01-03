const MIN_MERGE = 32;

let numberOfTimes = 0;

// Function to calculate minrun
function calculateMinRun(elements) {
  let reminder = 0;
  while (elements >= MIN_MERGE) {
    if (elements % 2 !== 0) {
      reminder = 1;
    }
    elements = Math.floor(elements / 2);
  }
  return elements + reminder;
}

// Insertion Sort
const insertionSortRange = (arr, left, right) => {
  for (let i = left + 1; i <= right; i++) {
    const temp = arr[i];
    let j = i - 1;
    while (j >= left && arr[j] > temp) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = temp;
  }
};

// MERGE SORTED ARRAY
const mergeRanges = (arr, left, mid, right) => {
  let len1 = mid - left + 1;
  let len2 = right - mid;

  let leftArr = [];
  let rightArr = [];

  for (let i = 0; i < len1; i++) {
    leftArr.push(arr[left + i]);
  }

  for (let i = 0; i < len2; i++) {
    rightArr.push(arr[mid + 1 + i]);
  }

  let i = 0, j = 0, k = left;

  while (i < len1 && j < len2) {
    if (leftArr[i] <= rightArr[j]) {
      arr[k++] = leftArr[i++];
    } else {
      arr[k++] = rightArr[j++];
    }
  }

  while (i < len1) {
    numberOfTimes++;
    arr[k++] = leftArr[i++];
  }
  while (j < len2) {
    numberOfTimes++;
    arr[k++] = rightArr[j++];
  }
};

// The main Timsort function
const timSort = (arr) => {
  const length = arr.length;
  const minRun = calculateMinRun(length);

  // 1. Insertion sort on runs
  for (let i = 0; i < length; i += minRun) {
    numberOfTimes++;
    insertionSortRange(arr, i, Math.min(i + minRun - 1, length - 1));
  }

  // 2. Merge runs
  for (let runSize = minRun; runSize < length; runSize = 2 * runSize) {
    for (let left = 0; left < length; left += 2 * runSize) {
      numberOfTimes++;
      const mid = left + runSize - 1;
      const right = Math.min(left + 2 * runSize - 1, length - 1);
      if (mid < right) {
        mergeRanges(arr, left, mid, right);
      }
    }
  }
  return arr;
};

const inputArray = [
  19,
  22,
  19,
  22,
  24,
  25,
  17,
  11,
  22,
  23,
  28,
  23,
  0,
  1,
  12,
  9,
  13,
  27,
  15,
];
const sortedArray = timSort(inputArray);

console.log(`
  NUMBER OF TIMES : ${numberOfTimes}
  TIMSORT RESULT: ${sortedArray}
`);
