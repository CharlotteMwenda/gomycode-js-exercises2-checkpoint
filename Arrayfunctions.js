// Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}
console.log(findMax([4, 7, 1, 9, 3]));


// Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}
console.log(findMin([4, 7, 1, 9, 3]));


// Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray([4, 7, 1, 9, 3]));


// Filter Array
function filterArray(arr, condition) {
  return arr.filter(condition);
}
console.log(filterArray([4, 7, 1, 9, 3], num => num > 4));