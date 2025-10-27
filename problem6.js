/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
 for(var i = 1; i <= experience; i++){
   
  startingSalary = startingSalary + startingSalary*0.05;
    
 }
 console.log(startingSalary.toFixed(2));


// var experience = 30; 
// var startingSalary = 45000;
// var currentSalary = startingSalary * Math.pow(1.05, experience);

// console.log(currentSalary.toFixed(2));