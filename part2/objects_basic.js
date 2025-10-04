// Object literals

const mySym = Symbol("mySymbol"); //this is how Creating a symbol to use as a property key

const JSuser = {
  name: "Prottoy",
  [mySym]: "symbol property", // Using a symbol as a property key
  age: 20,
  isAdmin: true,
  skills: ["JavaScript", "React", "Node.js"],
};

console.log(JSuser["name"]); // Accessing the name property using bracket notation for the not spacing key value.
console.log(JSuser[mySym]); // Accessing the symbol property
console.log(JSuser.age); //dot access of a property(maximum used)
console.log(JSuser.isAdmin);
console.log(JSuser.skills);

JSuser.name = "Monjurul islam"; // Changing the name property
console.log(JSuser["name"]);

JSuser.skills.push("Express.js"); // Adding a new skill to the skills array

//Object.freeze(JSuser); // Freezing the object to prevent any value changes

//function in a object

JSuser.greeting = function () {
  console.log("Hello js user"); // This is a fucntion method in the object
};

JSuser.greetingtwo = function () {
  console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`); // this refers to the object itself in the function
};

console.log(JSuser.greeting()); // Calling the greeting method
console.log(JSuser.greetingtwo()); // Calling the greetingtwo method
