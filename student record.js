const Student1={
    Fname:"Jackson",
    Mname:"lamar",
    Lname:"Michael",
    YearOfBirth:2006,  //A note here when making an object the inside attributes ill call them dont use equal sign they use colon and then comma//
    FileNo:16063,
    mathM:89,
    phyM:60,
    engM:90,
    javaM:80,
    compM:73,
}

let AverageMarks =(Student1.mathM+Student1.phyM+Student1.engM+Student1.javaM+Student1.compM)/5;//when refering to anything in the object start with object name then dot then the attribute //
let grade;
switch (true){
    case AverageMarks>=75: // switch case compares directly so its either or not u get me so like for grades the switch ( )is going to be true then we se e if its true or not useee //
        grade="A";
        break;
    case AverageMarks>=65:
        grade="A";
        break;
    case AverageMarks>=55:
        grade="A";
        break;
    case AverageMarks>=45:
        grade="A";
        break;   
    default :
    grade="F";
}
    let cyr=2026;
    let Age=(Student1.YearOfBirth-cyr)*-1;

    let fullName= Student1.Fname+" "+Student1.Mname+" "+Student1.Lname;


    console.log("--------------------students details----------------------");
    console.log(`The students name is ${fullName} he is ${Age} years old and has an average score of ${AverageMarks} which is the equivalent
    of the ${grade} grade.His file number otherwise known as the admission number is ${Student1.FileNo}`);
    console.log("-----------------------");
    /* And just like that i have done a mini project practicing most of the stuff i did well i havent done bigint and i havent done symbol
    and a few others but thats ok at least i have this part down right */
    