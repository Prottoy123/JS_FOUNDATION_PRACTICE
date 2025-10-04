class User {
  constructor(username) {
    this.username = username;
  }

  logMe() {
    console.log(`username: ${this.username}`);
  }
  static createID() {
    // static stop to access to this ID.
    return `123`;
  }
}

const prottoy = new User("Prottoy");
// console.log(prottoy.createID());

class Teacher extends User {
  constructor(username, email) {
    super(username);
    this.email = email;
  }
}

const iphone = new Teacher("iphone", "i@phone.com");

iphone.logMe();
