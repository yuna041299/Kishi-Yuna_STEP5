alert("JS動いてる");

const textBox = document.getElementById("textBox");
const showButton = document.getElementById("showButton");
const result = document.getElementById("result");

const colorButton = document.getElementById("colorButton");

const table = document.getElementById("table");
const count = document.getElementById("count");

showButton.addEventListener("click",function(){
    const inputText = textBox.value;

    if (inputText === "") {
        alert("入力値が空です。");
        return;
    }

        result.textContent = inputText;
        result.classList.toggle("highlight");

        const newRow = table.insertRow(-1);
        const textCell = newRow.insertCell(0);
        const buttonCell = newRow.insertCell();

        textCell.textContent = inputText;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "削除";

        buttonCell.appendChild(deleteButton);

        if (table.rows.length > 3) {
            table.deleteRow(0);
        }

        count.textContent = table.rows.length;

        if (table.rows.length >= 3) {

            showButton.style.display = "none";
        
        }

        

        deleteButton.addEventListener("click" , function(){
            newRow.remove();
    
            count.textContent = table.rows.length;

            if (table.rows.length < 3) {

                showButton.style.display = "inline-block";
            
            }
    });
});

const colors = ["lightblue" , "lightgreen" ,"lightcoral"];
let colorIndex = 0;
colorButton.addEventListener("click" , function(){
    document.body.style.backgroundColor = colors[colorIndex];
    colorIndex++;

    if(colorIndex >= colors.length) {
        colorIndex = 0;
    }
});

for(let i = 1; i <= 5; i++) {

    console.log(i);

}