//Reverse a string

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("My Name is Charlotte Mwenda"));

// Count Characters
function countCharacters(str) {
  return str.length;
}
console.log(countCharacters("Javascript is the best language i have learnt so far"));

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
console.log(capitalizeWords("Mr.Mwero our tutor is the best"));


