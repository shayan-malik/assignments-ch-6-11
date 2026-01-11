// let userCity = prompt("Enter Your City");        //1.

// if(userCity == "Karachi"){
//     console.log("Welcome to city of lights");
    
// }


// let gender = prompt("Enter Your Gender");        //2.

// if(gender == "Male"){
//     console.log("Good Morning Sir");
// }

// else if(gender == "Female"){
//     console.log("Good Morning Ma'am");
    
// }


// let signalColor = prompt("Enter Signal Color");      //3.

// if(signalColor == "Red"){
//     console.log("Must Stop");    
// }

// else if(signalColor == "Yellow"){
//     console.log("Ready to Move");    
// }

// else if(signalColor == "Green"){
//     console.log("Move Now");
    
// }


// let remainingFuel = prompt("Enter Remaining Fuel");      //4.

// if(remainingFuel < "0.25"){
//     console.log("Please refill the fuel in your car");
    
// }



// let a = 4;                                                //5(a).

// if(++a === 5){
//     alert("given condition for variable a is true");
// }


// let b = 82;                                              //5(b).

// if(b++ === 83){
//     alert("given condition for variable b is true");
// }


// let c = 12;                                             //5(c).

// if(c++ === 13){
//     alert("condition 1 is true");
// }

// if(c === 13){
//     alert("condition 2 is true");
// }

// if(++c < 14){
//     alert("condition 3 is true");
// }

// if(c === 14){
//     alert("condition 4 is true");
// }


// let materialCost = 20000;                               //5(d).
// let laborCost = 2000;
// let totalCost = materialCost + laborCost;

// if(totalCost === laborCost + materialCost){
//     alert("The Cost Equals");
// }


// if(true){                                                  //5(e).
//     alert("True");
// }

// if(false){
//     alert("False")
// }


// if("car" < "cat"){                                          //5(f).
//     alert("car is smaller than cat")
// }



// let marksObtained = Number(prompt("Enter Marks Obtained"));         //6.
// let totalMarks = Number(prompt("Enter Total Marks"));
// let grade;
// let remarks;

// let percentage = marksObtained / totalMarks * 100;

// if(percentage >= 80){
//     grade = "A-one", remarks = "Excellent";    
// }

// else if(percentage >= 70){
//     grade = "A", remarks = "Good";
// }

// else if(percentage >= 60){
//     grade = "B", remarks = "You need to improve";   
// }
// else{
//     grade = "Fail", remarks = "Sorry";
    
// }


// console.log("Total Marks:", totalMarks);
// console.log("Marks obtained:", marksObtained);
// console.log("Percentage:", percentage + "%");
// console.log("Grade:", grade);
// console.log("Remarks:", remarks);



// let secretNumber = 7;                                                   //7.
// let userInput = Number(prompt("Enter any number From 1 to 10"));

// if(userInput == secretNumber){
//     alert("Bingo! Correct Answer")
// }

// else if(userInput == secretNumber+1){
//     alert("Close Enough to the Correct Answer")
// }



// let userInput = Number(prompt("Enter any number"));                             //8.

// if(userInput % 3 == 0){
//     alert("The Number is divisible by 3")
// }



// let userInput = Number(prompt("Enter Even or Odd Number"));                      //9.

// if(userInput % 2 == 0){
//     alert("Even Number");
// }

// else{
//     alert("Odd Number");
// }



// let temperature = Number(prompt("Enter Current Temperature"));                      //10.

// if(temperature > 40){
//     alert("It is too hot outside")
// }
// else if(temperature > 30){
//     alert("The Weather today is normal");
// }
// else if(temperature > 20){
//     alert("Today's Weather is Cool")
// }
// else{
//     alert("OMG! Today;s Weather is so Cool")
// }




let firstNumber = Number(prompt("Enter First Number"));
let secondNumber = Number(prompt("Enter Second Number"));
let operators = prompt("Enter Operator: +, -, *, /, %");


if(operators == "+"){
    alert(firstNumber + secondNumber)
}
else if(operators == "-"){
    alert(firstNumber - secondNumber)
}
else if(operators == "*"){
    alert(firstNumber * secondNumber)
}
else if(operators == "/"){
    alert(firstNumber / secondNumber)
}
else if(operators == "%"){
    alert(firstNumber % secondNumber)
}
else{
    alert("Enter Operator")
}