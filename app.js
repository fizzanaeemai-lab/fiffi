let studentNamesLiteral = [];
let studentNamesObject = new Array();
let stringArray = ["apple", "banana", "cherry"];
let numberArray = [10, 20, 30, 40, 50];
let booleanArray = [true, false, true, false];
let mixedArray = ["Sara", 25, true, "Maths"];
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("<h3>Qualifications:</h3>");
for(let i = 0; i < qualifications.length; i++){
    document.write(qualifications[i] + "<br>");
}
let students = ["Michael", "John", "Tony"];
let scores = [320, 230, 480];
let totalMarks = 500;

for(let i = 0; i < students.length; i++){
    let percentage = (scores[i] / totalMarks) * 100;
    document.write("Score of " + students[i] + " is " + scores[i] + ". Percentage: " + percentage + "%<br>");
}
let colors = ["Red", "Green", "Blue", "Yellow"];
document.write("<b>Original colors:</b> " + colors + "<br>");


let firstColor = prompt("Enter a color to add to the beginning:");
colors.unshift(firstColor);
document.write("<b>After adding to beginning:</b> " + colors + "<br>");

let lastColor = prompt("Enter a color to add to the end:");
colors.push(lastColor);
document.write("<b>After adding to end:</b> " + colors + "<br>");

colors.unshift("Purple", "Orange");
document.write("<b>After adding two colors to beginning:</b> " + colors + "<br>");

colors.shift();
document.write("<b>After deleting first color:</b> " + colors + "<br>");


colors.pop();
document.write("<b>After deleting last color:</b> " + colors + "<br>");


let index = parseInt(prompt("At which index do you want to add a color?"));
let newColor = prompt("Enter the color to add at index " + index + ":");
colors.splice(index, 0, newColor); 
document.write("<b>After adding color at index " + index + ":</b> " + colors + "<br>");

