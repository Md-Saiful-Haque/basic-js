/** Problem 04 - (Delete / Store) */
var fileName = "result.pdf";
//write your code here
if(fileName[0] == "#" || fileName.slice(-4) == ".pdf" || fileName.slice(-4) == "docx"){
    console.log("Store");
}
else {
    console.log("Delete");
}



