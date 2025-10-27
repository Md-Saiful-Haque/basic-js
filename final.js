/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var divide = area / 2;
console.log(divide);



/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money >= 25000){
    console.log("Laptop");
}
else if(money >= 10000){
    console.log("Cycle");
}
else {
    console.log("Chocolate")
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
for(var day = 1; day <= lastDay; day++){
    if(day % 3 === 0){
        console.log(day,"-","medicine");
    }
    else{
        console.log(day,"-","rest")
    }
}


/** Problem 04 - (Delete / Store) */
var fileName = "result.pdf";
//write your code here
if(fileName[0] == "#" || fileName.slice(-4) == ".pdf" || fileName.slice(-4) == "docx"){
    console.log("Store");
}
else {
    console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var uniEmail = student.name + student.roll +"."+ student.department + "@ph.ac.bd"
console.log(uniEmail);


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
 for(i = 1; i <= experience; i++){
    startingSalary = startingSalary + startingSalary*0.05;
    
 }
 console.log(startingSalary.toFixed(2));