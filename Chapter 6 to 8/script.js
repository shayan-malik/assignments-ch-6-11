// console.log("Result:");

// let a = 10;

// console.log("The value of a is: " + a);


// console.log("The value of ++a is: " + ++a);
// console.log("Now the Value of a is: " + a);


// console.log("The value of a++ is: " + a++);
// console.log("Now the Value of a is: " + a);


// console.log("The value of --a is: " + --a);
// console.log("Now the Value of a is: " + a);


// console.log("The value of --a is: " + a--);
// console.log("Now the Value of a is: " + a);




// let a = 2, b = 1;

// let result = --a - --b + ++b + b--;

// console.log(result);

// //Explain

// console.log("--a = 1");
// console.log("--a - --b = 1");
// console.log("--a - --b + ++b = 2");
// console.log("--a - --b + ++b + b-- = 3");

// console.log("a is " + a);
// console.log("b is " + b);
// console.log("result is " + result);




// let userName = prompt("Enter Your Name");
// console.log("Hello "+ userName + "!");


// let userInput = Number(prompt("Enter a table number"));


// for (i = 1; i <= 10; i++){

//     if(userInput == ""){
//     console.log("5 " + "x " + i + " = " + i * 5);
//     }

//     else{
//         console.log(userInput + " x " + i + " = " + i * userInput)
//     }
    
// }



let totalMarks = 100;

let sub1 = prompt("Enter Subject 1");
document.getElementById("sub1").innerHTML = sub1;

let sub2 = prompt("Enter Subject 2");
document.getElementById("sub2").innerHTML = sub2;

let sub3 = prompt("Enter Subject 3");
document.getElementById("sub3").innerHTML = sub3


document.getElementById("totalsub1").innerHTML = totalMarks;
let obtFirstsub = Number(prompt("Enter Subject 1 Obtained Marks"));
document.getElementById("obtsub1").innerHTML = obtFirstsub;

document.getElementById("totalsub2").innerHTML = totalMarks;
let obtSecondsub = Number(prompt("Enter Subject 2 Obtained Marks"));
document.getElementById("obtsub2").innerHTML = obtSecondsub;

document.getElementById("totalsub3").innerHTML = totalMarks;
let obtThirdsub = Number(prompt("Enter Subject 3 Obtained Marks"));
document.getElementById("obtsub3").innerHTML = obtThirdsub;


let percentage;
percentage = obtFirstsub / totalMarks * 100;
document.getElementById("sub1percentage").innerHTML = percentage + "%";

percentage = obtSecondsub / totalMarks * 100;
document.getElementById("sub2percentage").innerHTML = percentage + "%";

percentage = obtThirdsub / totalMarks * 100;
document.getElementById("sub3percentage").innerHTML = percentage + "%";


let allSubMarks = 300;
document.getElementById("totalmarks") .innerHTML = allSubMarks;

let totalObtainedMarks = obtFirstsub + obtSecondsub + obtThirdsub;
document.getElementById("obtmarks").innerHTML = totalObtainedMarks;

percentage = totalObtainedMarks / allSubMarks * 100;
document.getElementById("percentage").innerHTML = percentage + "%";












