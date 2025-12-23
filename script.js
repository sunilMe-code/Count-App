let countEl = document.getElementById("countElement");
let plus = document.getElementById("increase");
let minus = document.getElementById("decrease");
let count = 0;
let x = 0;

// Count increase +
const increase = ()=>{
  count++;
  countEl.textContent = count;
}

// Count decrease -
const decrease = () => {
      if(count === 0 ){
        count = 0
    }else {
          count--;
    }
  countEl.textContent = count;
}

// Count reset 
const reset = () => {
  count = 0;
  countEl.textContent = count;
}