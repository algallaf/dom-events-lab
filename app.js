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
 const result = eval(`${previos}${operator}${current}`);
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
}
