let x = 1;
mainone();
maintwo();
console.log(x);

function mainOne() {
  let x = 10;
  console.log(x);
}
function mainTwo() {
  let x = 100;
  console.log(x);
}

// How the javascript funcions gonna work, In javascript functions have their own local varable execution
// Even thought the same variable name is used in the main function and inside the function, they are different variables.
// At first Global execution context is create it goes sequentially and then the function execution context is created when the function is called.

// Learned all about lexical scpoing in javascirpt;

function a() {
  let y = 20;
  v();
  function v() {
    let m = 20;
    f();
    function f() {
      console.log(m);
      console.log(b);
    }
  }
}
a();
let b = 100;

// now f() function is access the local environemnt of f() and lexical environment of V() and lexical environment of
// a() alon with lexical environment of global execution context. This is how the lexical scoping works in javascript.
