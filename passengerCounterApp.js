//====Create the Save Feature====
let countEl = document.getElementById("count-el")
let count = 0;
function increment() {
    count++;
    countEl.textContent = count;
}

let saveEl = document.getElementById("save-el")
function save() {
 let countStr = count + " - ";
 saveEl.textContent+= countStr; //old bhi rhne do new add krdo
 countEl.textContent = 0; //onscreen reset
 count = 0; //in memory reset
}
console.log("Let's count people on the subway");
