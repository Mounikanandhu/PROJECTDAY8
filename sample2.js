 function countWords(str) {
   return str.trim().split(/\s+/).length;
}
const text = "Hello, this is a simple test.";
console.log(countWords(text)); // Output: 6