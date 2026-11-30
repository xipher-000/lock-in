const student = {
    name: "Ephraim Michael",
    age: 20,
    university: "Egerton",
    isEnrolled: true,
    middleName: null,
    phoneNumber: undefined,
    studentId: 12345678901234567890n
};

console.log(typeof student.name);
console.log(typeof student.age);
console.log(typeof student.isEnrolled);
console.log(typeof student.middleName);
console.log(typeof student.studentId);

let student1= {
 Name:"Ephraim Michael",
 age : 20,
 enrolled:true,
 middleName : null,
 phoneNumber:undefined,
}

console.log(student1.Name+typeof student1.Name);
console.log(student1.age+typeof student1.age);
console.log("Name:", student1.Name, "| Type:", typeof student1.Name);
console.log(student1.middleName+typeof student1.middleName);
console.log(student1.phoneNumber+typeof student1.phoneNumber);

let TotalFees= 1000;
let AdditionalFees= 5000;
let finalFees = TotalFees + AdditionalFees;
console.log(finalFees+typeof finalFees);




const Fname = "Ephraim Michael";
let age = 20;
let enrolled = true;
let middleName = null;
let phoneNumber = undefined;

// Display information and data types
console.log("Name:", Fname, "| Type:", typeof Fname);
console.log("Age:", age, "| Type:", typeof age);
console.log("Enrolled:", enrolled, "| Type:", typeof enrolled);
console.log("Middle Name:", middleName, "| Type:", typeof middleName);
console.log("Phone Number:", phoneNumber, "| Type:", typeof phoneNumber);

// Calculate fees
let totalFees = 1000;
let additionalFees = 5000;

let fFees = totalFees + additionalFees;

console.log("Final Fees:", fFees, "| Type:", typeof fFees);


/*Type coercion is the process of converting a value from one data type to another. In JavaScript, this can happen implicitly or explicitly. Implicit coercion occurs when JavaScript automatically converts a value to a different type during an operation, while explicit coercion is when you manually convert a value using functions like Number(), String(), or Boolean().*/