const numberInput = document.getElementById("numberInput");
const checkButton = document.getElementById("checkButton");
const result = document.getElementById("result");

let number;

checkButton.addEventListener("click", function() {

    if (numberInput.value.trim() === "") {
        result.innerText = "Please enter a number.";
        return;
    }

    number = Number(numberInput.value);

    if (!Number.isInteger(number)) {
        result.innerText = "Please enter a whole number.";
    }
    else if (number % 2 === 0) {
        console.log("The number " + number + " is even.");
        result.innerText = "The number " + number + " is EVEN.";
    }
    else {
        console.log("The number " + number + " is odd.");
        result.innerText = "The number " + number + " is ODD.";
    }

});