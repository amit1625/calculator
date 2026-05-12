const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");

function insertValue(val){
display.value += val;
}

function clearDisplay(){
display.value = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function formatResult(num){
if(Number.isInteger(num)) return num;
return parseFloat(num.toFixed(8));
}

function addHistory(exp,res){
const li = document.createElement("li");
li.textContent = exp + " = " + res;
li.onclick = ()=> display.value = res;
historyList.prepend(li);
}

function calculate(){
try{
let exp = display.value;
if(exp==="") return;
let result = eval(exp);
result = formatResult(result);
display.value = result;
addHistory(exp,result);
}catch{
display.value = "Error";
}
}

function sqrtValue(){
try{
let exp = display.value;
let result = formatResult(Math.sqrt(eval(exp)));
display.value = result;
addHistory("√("+exp+")",result);
}catch{
display.value = "Error";
}
}

function square(){
try{
let exp = display.value;
let result = formatResult(Math.pow(eval(exp),2));
display.value = result;
addHistory(exp+"²",result);
}catch{
display.value = "Error";
}
}

function power(){
insertValue("**");
}

function sinValue(){
try{
let exp = eval(display.value);
let result = formatResult(Math.sin(exp*Math.PI/180));
display.value = result;
addHistory("sin("+exp+")",result);
}catch{
display.value="Error";
}
}

function cosValue(){
try{
let exp = eval(display.value);
let result = formatResult(Math.cos(exp*Math.PI/180));
display.value = result;
addHistory("cos("+exp+")",result);
}catch{
display.value="Error";
}
}

function tanValue(){
try{
let exp = eval(display.value);
let result = formatResult(Math.tan(exp*Math.PI/180));
display.value = result;
addHistory("tan("+exp+")",result);
}catch{
display.value="Error";
}
}

function logValue(){
try{
let exp = eval(display.value);
let result = formatResult(Math.log10(exp));
display.value = result;
addHistory("log("+exp+")",result);
}catch{
display.value="Error";
}
}

function lnValue(){
try{
let exp = eval(display.value);
let result = formatResult(Math.log(exp));
display.value = result;
addHistory("ln("+exp+")",result);
}catch{
display.value="Error";
}
}

function factorial(){
try{
let n = parseInt(eval(display.value));
if(n<0) return display.value="Error";

let fact = 1;
for(let i=1;i<=n;i++){
fact *= i;
}

display.value = fact;
addHistory(n+"!",fact);

}catch{
display.value="Error";
}
}

function clearHistory(){
historyList.innerHTML = "";
}

themeBtn.onclick = function(){
document.body.classList.toggle("light");
themeBtn.innerText =
document.body.classList.contains("light") ? "☀️" : "🌙";
}

/* Keyboard Support */
document.addEventListener("keydown",function(e){

if((e.key>=0 && e.key<=9) || ['+','-','*','/','.','%','(',')'].includes(e.key)){
insertValue(e.key);
}

else if(e.key==="Enter"){
e.preventDefault();
calculate();
}

else if(e.key==="Backspace"){
deleteLast();
}

else if(e.key==="Escape"){
clearDisplay();
}

});