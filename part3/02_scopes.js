let x = 5; // Global scope

if (true) {
  // Block scope
  let a = 10;
  const b = 20;
  var c = 30; // this var can be accessed outside the block which is why its used can be a problem
}

function one() {
  // Function scope
  const uswename = "prottoy";

  function two() {
    // Nested function scope
    const website = "prottoy.com";
    console.log();
  }
}
