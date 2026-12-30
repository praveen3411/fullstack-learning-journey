// Now we Gonna learn how to work javascript code, How the javascript gonna execute.

//1. Javascript inside works with all about execution context.
//2. It has mainly two components one is Memeory context which we can call it as a Variable Environment. 
//3. One more component name is code component wchich we call it as thread of execution.
//4. memory stores key value pairs like variables and functions.
//5. Now wa can say javascript is a single threaded syncronous programming language.


var n = 2; 
function square (num){
    var ans = num *num;
    return ans;
}
var square2 = square(n);
var square4 = square(4);

// This is the problem i took for example, Now i am going to take real example 


var pass =10;
function praveen (ins){
    var done = ins + ins;
    return done;
}
var answerOne = praveen(pass);
var answerTwo = praveen(10);
