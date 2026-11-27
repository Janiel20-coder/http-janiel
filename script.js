
let userName = "Mary";

// 2. Condition checking user's age
let age = 25;

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are below 18.");
}

// 3. Loop counting from 1 to 5
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// 4. Function displaying greeting
function greetUser() {
    document.getElementById("message").innerHTML =
    "Hello, " + userName + "! Welcome to my webpage.";
}