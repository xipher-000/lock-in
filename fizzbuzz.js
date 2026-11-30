/*Write FizzBuzz for 1 to 30. You'll know it's right if:

3 prints Fizz
10 prints Buzz
15 prints FizzBuzz
7 prints 7*/

const Numbers=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
for(const n of Numbers){
    if((n%3)==0 && (n%5)==0){
        console.log("FizzBuzz");
    }
    else if((n%3)==0){
        console.log("Fizz");
    }
    else if((n%5)==0){
        console.log("Buzz");
    }
    else {
        console.log(n)
    }
}