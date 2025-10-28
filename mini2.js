function checkPalindrome() {
  let input = document.getElementById("userInput").value;

  // Remove spaces and special characters, convert to lowercase
  let cleanStr = input.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

  // Reverse the string
  let reversedStr = cleanStr.split("").reverse().join("");

  // Compare and display result
  if (cleanStr === reversedStr && cleanStr !== "") {
    document.getElementById("result").textContent = "✅ Palindrome";
  } else {
    document.getElementById("result").textContent = "❌ Not a Palindrome";
  }
}
