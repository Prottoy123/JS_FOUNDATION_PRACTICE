class User {
  constructor(username, email, password) {
    this.username = username;
    this.email = email;
    this.password = password;
  }

  encryptPassword() {
    // Simple encryption logic (for demonstration)
    return `${this.password}abc`;
  }
  changeUsername() {
    return `${this.username.toUpperCase()}`;
  }
}

const chai = new User("chai", "chai@gmail.com", "chai123");

console.log(chai.encryptPassword()); // Output: chai123abc
console.log(chai.changeUsername()); // Output: CHAI

// behind the scene if there is no classes used for this code

function User(username, email, password) {
  this.username = username;
  this.email = email;
  this.password = password;
}

User.prototype.encryptPassword = function () {
  return `${this.password}abc`;
};

User.prototype.changeUsername = function () {
  return `${this.username.toUpperCase()}`;
};

const tea = new User("tea", "tea@gmail.com", "tea123");

// console.log(tea.encryptPassword());
// console.log(tea.changeUsername());
