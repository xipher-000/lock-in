
//currency converter//
let balance=5000;
const exchangeRate=130;
let converted= balance/exchangeRate;
console.log(`The initial balance in ksh is ${balance} when converted to USD which has an exchange rate of${exchangeRate} we get${converted}`);


//Age calculator//
const birthYear=2006;
let currentYear=2026;
let Age= currentYear - birthYear;
console.log(`The approximate age for this person is ${Age}`);
e 

//Student grade calculator//
let marks  = 76;
if (marks >=70){
    console.log("A")
} else if(marks >=60){
    console.log("B")
}else if(marks >=50){
    console.log("C")
}else if (marks >=40){
    console.log("D")
}else{
    console.log("E")
}




const studentName="John Doe";
let MathMarks=85;   
let ProgrammingMarks=76;
let PhysicsMarks=64;
let averageMarks=(MathMarks+ProgrammingMarks+PhysicsMarks)/3;
let grade;
if (averageMarks >=70){
    grade = "A";
} else if(averageMarks >=60){
    grade = "B";
}else if(averageMarks >=50){
    grade = "C";
}else if (averageMarks >=40){
    grade = "D";
}else{
    grade = "E";
}
let result;
if(averageMarks>=40){
    result = "passed";
}else{
    result = "failed";
}

console.log(`The average marks for ${studentName} is ${averageMarks} and the grade is ${grade} and the result is ${result} `);