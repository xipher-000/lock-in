//variables//
let bal = 10;
let expenses = 20;
let remaining= bal - expenses
console.log(remaining);

/* so the output will be -10 because the expenses are greater than the balance. */
/* so what happened  balance stored 10 and expenses stored 20 and then we subtracted expenses from balance and stored the result in remaining variable. */
/*variable declaration is done with the  key word let
sometimes const but const is when u do not intend to reassign  the 
older version of declaring variables is var like var score =12 something like that but we 
 now just be using const an let ya get me*/

 let account=1000;
 account=account+500;
 const withdrawal=300;
 let finalBalance=account-withdrawal;

 console.log(account);
 console.log(withdrawal);
 console.log(finalBalance);


 /*  the shown account has 1500 and then withdrawal is 300 
  then the  final is like 1200 */


  //DATA TYPES//
  let Fname ="Michael";
  let ageYrs= 29;
  let isStudent=true;

  /* so we have namer age and iis student  which reps 3 
  different data types  string integer and boolean*/
  // java script has 7 primitive data types//
   /* 1. string
       they can use double quotes or single quotes or backticks
       backticks are used for template literals*/
    //exAAmple//
    let productName= "Laptop";
    let productDescription= 'This is a high-end laptop';
//Number//
let price= 1500;
let quantity= 5;
let totalCost= price * quantity;
//Boolean//
let isAvailable= true;
let isOutOfStock= false;    


// type of operator//
console.log(typeof productName); // string we use type of operator to show the data type of a variable
console.log(typeof price); // number
console.log(typeof isAvailable); // boolean
console.log(typeof isOutOfStock); // boolean

/* javascript also has NaN which stands for Not a Number and it is a special value that indicates that a value is not a valid number.
for example if we try to perform a mathematical operation on a string that cannot be converted to a number, we will get NaN as the result.*/
console.log(typeof NaN); // number


//Null and Undefined//
let myVariable = null;
console.log(myVariable); // null
//the output will be null because we have assigned the value of null to the variable myVariable. Null is a special value that represents the absence of any object value. It is often used to indicate that a variable has no value or that an object property does not exist.//


/* Undefined  vs   Null
 Undefined value has not been assigned to a variable while null is an assignment value that represents no value or no object.
  Undefined is a type itself while null is an object.
  Undefined is the default value of uninitialized variables while null is an explicit assignment value.
  Undefined is used by the JavaScript engine while null is used by the programmer.*/


  //Bigint//
  let bigNumber = 1234567890123456789012345678901234567890n;
  console.log(bigNumber);
  // notice the n at the end of the number which indicates that it is a BigInt. BigInt is a built-in object in JavaScript that provides a way to represent whole numbers larger than 2^53 - 1, which is the largest number JavaScript can reliably represent with the Number primitive. BigInt can be used for arbitrarily large integers, and it can be created by appending n to the end of an integer literal or by calling the BigInt() constructor function.//
  /*Number.MAX_SAFE_INTEGER-- ordinary numbers have a safe integer of  this 9007199254740991 which is the maximum safe integer value that can be represented in JavaScript. Any integer value larger than this may not be accurately represented due to the limitations of the Number type. This is because JavaScript uses a floating-point representation for numbers, which can lead to precision errors when working with very large integers. To work with integers larger than this, we can use the BigInt type.*/

  //Symbol//
  /*Symbols basically create unique identifiers  for objects. They are often used as keys for object properties to avoid naming collisions. Each time you create a new Symbol, it is guaranteed to be unique, even if you use the same description.*/
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2);


//non primitive data types//
//Objects//
let person = {
  name: "John",
  age: 30,
  email: "john@example.com"
};
console.log(person.name); // John




//operators//
//Arithmetic operators//
let x = 10;
let y = 5;
let z = x + y;
console.log(z); // 15
 /* we have addition operator +, subtraction operator -, multiplication operator *, division operator /, modulus operator %, increment operator ++, and decrement operator --. These operators can be used to perform mathematical operations on numbers.*/
 // % this modulus operator just give s the remainder//


 let balance = 1000;

balance += 500; // balance = balance + 500
balance -= 200; // balance = balance - 200
balance *= 2;   // balance = balance * 2
balance /= 2;   // balance = balance / 2

console.log(balance);

//Increment and decrement//
let score = 10;

score++;
console.log(score); // 11

score--;
console.log(score); // 10

// javascript follows a specific order in operations//
/*Logical operators
These combine multiple conditions.

| Operator | Meaning | Example |
|---|---|---|
| && | AND — both conditions must be true | true && true → true |
| || | OR — at least one must be true | true || false → true |
| ! | NOT — reverses the Boolean | !true → false |*/


let newAge = 20;
let hasID = true;
console.log(newAge >= 18 && hasID); // true
let marks =85;
let attendance=90;
if(marks>=80&& attendance>=85){
  console.log("You are eligible for the scholarship.");
}



/*Template strings  
see with this we can concatenate  variables cleaner using 
${variable} syntax. This is called string interpolation.*/
let sName = "Ephraim";
let age = 20;

console.log(`My name is ${sName} and I am ${age} years old.`);
/* we use backticks to create a template string and then we can use ${} to insert variables or expressions into the string. This makes it easier to create dynamic strings without having to use concatenation with + operator.*/
// we can also do calculations //
console.log(`Next year, I will be ${age + 1} years old.`);







const StudentName= "Ephraim";
let course= "Computer Science";
let university = "Egerton University";
let year= 2;
console.log(`My name is ${StudentName}.I study${course}, at${university}and i am in mear${year}`)

