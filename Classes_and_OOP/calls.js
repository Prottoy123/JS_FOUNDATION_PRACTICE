function SetUsername(username) {
  this.username = username;
}

function createUsername(username, email, password) {
  SetUsername.call(this, username);
  this.email = email;
  this.password = password;
}

const chai = new createUsername("chai", "chai@example.com", "password123");
console.log(chai);

/*
🔑 So your sentence refined:

✔️ The this you pass into .call is the same this created by new in the main function (CreateUsername).
✔️ The "chai" parameter goes into SetUsername’s username.
✔️ Inside SetUsername, the this.username assignment does not replace this — it just adds a property (username) to the object.
*/
