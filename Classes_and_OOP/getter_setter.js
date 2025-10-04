class user {
  constructor(email, password) {
    this.email = email;
    this.password = password;
  }
  get password() {
    return this._password.toUpperCase();
  }
  set password(value) {
    this._password = value.toUpperCase();
  }
}

const prottoy = new user("prottoy@example.com", "securepassword");
console.log(prottoy.password);
