// // objects in new way

// const tinderUser = new Object();

tinderUser.name = "Monjurul Islam";
tinderUser.id = "123abc";
tinderUser.isloggedIn = false;
// console.log(tinderUser);

//nesting objects

const regularUser = {
  email: "regularuser@example.com",
  fullname: {
    userfullname: {
      firstname: "monjurul",
      lastname: "islam",
    },
  },
};
console.log(regularUser.fullname.userfullname.firstname); // Accessing the email property

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "a", 4: "b" };

// const obj3 = Object.assign({},obj1, obj2); // Merging obj2 into obj1. {} used to return a new object here. that means its a target object. but not compulsory

const obj4 = { ...obj1, ...obj2 }; //(popular) Merging obj2 into obj1 using spread operator. this is a new way to merge objects

console.log(tinderUser);

console.log(object.keys(tinderUser)); // Getting the keys of the tinderUser object which gives us an array of keys
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser)); // Getting the entries of the tinderUser object which gives us an array of key-value pairs
console.log(tinderUser.hasownProperty("name)"));

const courseone = {
  courseName: "js in english",
  price: 100,
  courseinstructor: "Monjurul Islam",
};

const { courseinstructor: instructor } = courseone; // Destructuring the courseone object to get the course property

console.log(courseinstructor); // Accessing the courseinstructor property using destructuring
console.log(instructor); // Accessing the instructor variable which is assigned the value of courseinstructor property
