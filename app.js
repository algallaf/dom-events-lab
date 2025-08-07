/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let current = '';
let previos = '';
let operator = '';
/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display');
const calculator = document.querySelector('#calculator');

/*----------------------------- Event Listeners -----------------------------*/
calculator.addEventListener('click', function(clicked){
const value = clicked.target.innerText
function calculate(previos, operator, current) {
 const a = Number(previos);
  const b = Number(current);
  if (operator === '+') return a + b;
  if (operator === '-') return a - b;
  if (operator === '*') return a * b;
  if (operator === '/') return b !== 0 ? a / b : 'Error';
  return 'Error';
}
  if (clicked.target.classList.contains('number')) {
    current += value;
  }

   else if (clicked.target.classList.contains('operator')) {
    if (value === 'C'){
     current = '';
 previos = '';
 operator = '';
  } else if (current) {
 operator = value;
 previos = current;
 current = '';
  }
  }
   else if (clicked.target.classList.contains('equals')) {
 if (operator && current && previos) {
 const result = calculate(previos, operator, current);
 current = result.toString();
 previos = '';
 operator = '';
 }
   }
   updatedisplay();

   });


/*-------------------------------- Functions --------------------------------*/
function updatedisplay() {
    display.innerText = current ;
};