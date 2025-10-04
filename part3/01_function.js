// function addtwonumebers(num1, num2) {
//      console.log(num1 + num2);

// }

// addtwonumebers(10, 20);  // Calling the function with two arguments

//funtion in a variable

function addtwonumebers(num1, num2) {
  // let result = num1 + num2; // Adding the two numbers
  // return result; // Returning the result
  return num1 + num2; // Directly returning the sum of the two numbers
} // after returning the result, the function execution ends.. there will be nothing will be work

// const result = addtwonumebers(10, 20); // Calling the function and storing the result
// console.log(result);
// Outputting the result to the console

function loggingUserMessage(username) {
  return `${username} just logged in`;
}
// console.log(loggingUserMessage("John Doe")); // Calling the function with a username argument

function calculateCartPrice(val1, val2, ...num1) {
  // here num1 is a rest parameter that collects all remaining arguments into an array
  return num1;
} //also val1 and val2 are taking 10 and 20 which is why it is not included in the num1 array

// console.log(calculateCartPrice(10, 20, 30, 30, 40)); // Calling the function with multiple arguments

// Function to handle an object with properties username and price

const user = {
  username: "JohnDoe",
  price: 100,
};

function handleobject(anyobject) {
  console.log(
    `username is ${anyobject.username} and price is ${anyobject.price}`
  );
}
handleobject(user); // Calling the function with an object argument

//array to function
const myNewArray = [1, 2, 3, 4, 5];

function returnsecondValur(getArray) {
  return getAarray[1]; // Accessing the second element of the array
}
console.log(returnsecondValur(myNewArray)); // Calling the function with an array argument
