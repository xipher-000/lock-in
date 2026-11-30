//switch//
 const choice =2;

 switch (choice){
    case 1:
        console.log("send money");
        break;
    case 2:
        console.log("withdraw money");
        break;
    case 3:
        console.log("Buy airtime");
        break;
    default:
        console.log("Invalid choice");
 }

 /* Basically switch gives options gives choices i guess thats all ive gotten like for 
  this one  the choice taken is 2 so withdraw money if they took 3
  it would be but airtime if one yes u get*/




const options=4;

  switch (options){
    case 1:
        console.log("Ugali and skuma");
        break;
    case 2:
        console.log("Rice and beans");
        break;
    case 3:
        console.log("Chapati and tea");
        break;
    case 4:
        console.log("Githeri");
        break;

     default:
        console.log("not in the menu");
  }




  //truthy falsy//
  //javascript's way of deciding whether  a value behaves like true or false  when in a condition//
  let username = "Ephraim";

if (username) {
    console.log("Welcome!");
} else {
    console.log("Please enter your username");
}
//the if part is not username equal to anything  unlike normal instances where there is a condition //
let age = 20;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Not an adult");
}// see how it looks normally//

//what makes something truthy or falsy is the value itself and not the data type//
// there are exactly 6 types of falsy values in javascript//

// 1. false  literally its false//

// 2. 0 //
let balance = 0;

if (balance) {
    console.log("You have money");
} else {
    console.log("Your balance is zero");
}


// 3. "" (empty string) //
let name = "";

if (name) {
    console.log("Name entered");
} else {
    console.log("Name is missing");
}


// 4. null //
let phoneNumber = null;

if (phoneNumber) {
    console.log("Phone number exists");
} else {
    console.log("No phone number provided");
}

// 5. undefined //
let age;

if (age) {
    console.log("Age exists");
} else {
    console.log("Age is missing");
}


// 6. NaN (Not a Number) //
let result = "hello" * 5;

console.log(result); // NaN


// so javascript has an inbuilt function called boolean() that can be used to check if a value is truthy or falsy//
console.log(Boolean(false));//false
console.log(Boolean(0));//false
console.log(Boolean(""));//false
console.log(Boolean(null));//false
console.log(Boolean(undefined));    //false
console.log(Boolean(NaN)); //false      



// where this applies  imagine a student logs in without entering username and password and the system checks if the username and password are truthy or falsy if they are falsy it will not allow the student to log in//
const username = "";

if (!username) {
    console.log("Please enter your username");
}// the not converts the falsy to truthy and the if statement is true so it executes the code inside the if block//




//LOOPS//
//for loop//
for(let i=1; i<=5; i++){
    console.log(i);// 1 2 3 4 one per line
}

/*for ( START ; STOP-CONDITION ; STEP )
      let i = 1 ;   i <= 5      ; i++  */



// while loop//
// use for when u know how many times and while when u know when 2 stop//
//print 1 to 7 is a for job keep saving untill i reach 1000 is a while job//
let saved = 0;
let dayss = 0;

while (saved < 1000) {
    saved += 300;
    days++;
}

console.log(`It took ${days} days`);

/* while(condition){
     body
}*/



let save=0;
let days=0;

while(save<=1000){
    save+=150;
    days++;
}
console.log(`it takes ${days} days to reach 1000`)





// for ....of loop//
// for of says for each item on the list do something...//

const meals = ["Ugali", "Rice", "Chapati"];

for (const meal of meals) {
    console.log(meal);
}

//for a meal in meals output the meal//
for (const letter of "Egerton") {
    console.log(letter);
}



const marks =[85,76,64,90];
//use for of to calculate the total then  the average (total div by marks.length)//
let total=0;
for(const m of marks){
    total+=m;
}
let average =total/marks.length;
console.log(`Total: ${total}, Average: ${average}`);






//Fizz buzz
