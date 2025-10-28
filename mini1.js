function generateUsername() {
  // Get user input
  let firstName = prompt("Enter your first name:");
  let lastName = prompt("Enter your last name:");

  // Take first 3 letters from each (convert to lowercase)
  let firstPart = firstName.substring(0, 3).toLowerCase();
  let lastPart = lastName.substring(0, 3).toLowerCase();

  // Generate random number between 100 and 999
  let randomNum = Math.floor(Math.random() * 900) + 100;

  // Combine all parts
  let username = firstPart + lastPart + randomNum;

  // Display the generated username
  document.getElementById("result").innerHTML = "Your generated username is: " + username;
}
