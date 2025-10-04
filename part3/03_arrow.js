const user = {
  username: "prottoy",
  price: 100,

  welcomeMessage: function () {
    console.log(`${this.username}, welcome to website`); //(this) keyword refers to the current context
    console.log(this);
  },
};

user.welcomeMessage();

user.username = "sam"; // now sam will be the printed in welcome message
user.welcomeMessage();

console.log(this); // but here you will get empty value because in global scope there are not any value present

function show() {
  console.log(this); // here you will get different values without any variable or value input
}

show(); // this will print the global object in browser and empty object in nodejs

// const arrow = () => {
//   let username = "prottoy";
//   console.log(this); // in arrow function this will always refer to the global object
// }

const addtwo = (num1, num2) => {
  return num1 + num2;
};

const addTwo = (num1, num2) => num1 + num2; // if you have only one line of code then you can write like this

const addone = (num1, num2) => num1 + num2; //here you dont need to return as you use () to wrap the code.
// but if you use {} then you need to return the value

//syntax of arrow function
// const functionName = (parameter1, parameter2, ...) => {
