function fibs(n) {
  let arr = [];
  for (let i = 0; i < n; i++) {
    if (i < 2) {
      arr.push(i);
    } else {
      arr.push(arr[i - 1] + arr[i - 2]);
    }
  }
  return arr;
}

// const arr = fibs(10);
// console.log(arr);

function fibsRec(n) {
  if (n < 2) return n;
  return (fibsRec(n - 1) + fibsRec(n - 2));
}

function printFibsRec(n) {
  let arr = [];
  for (let i = 0; i < n; i++) {
    arr.push(fibsRec(i));
  }
  return arr;
}

console.log(printFibsRec(8));