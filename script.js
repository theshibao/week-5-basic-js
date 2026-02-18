let counterValue = 0;

function updateCounterDisplay() {
    document.getElementById("counter").innerText = counterValue;
}

function tickUp() {
    counterValue++;
    updateCounterDisplay();
}

function tickDown() {
    counterValue--;
    updateCounterDisplay();
}

function runForLoop() {
    let result = "";

    for (let i = 0; i <= counterValue; i++) {
        result += i + " ";
    }

    document.getElementById("forLoopResult").innerText = result.trim();
}

function showOddNumbers() {
    let result = "";

    for (let i = 1; i <= counterValue; i++) {
        if (i % 2 !== 0) {
            result += i + " ";
        }
    }

    document.getElementById("oddNumberResult").innerText = result.trim();
}

function addMultiplesToArray() {
    let arr = [];

    for (let i = counterValue; i >= 5; i--) {
        if (i % 5 === 0) {
            arr.push(i);
        }
    }

    console.log(arr);
}

function printCarObject() {
    let car = {
        cType: document.getElementById("carType").value,
        cMPG: document.getElementById("carMPG").value,
        cColor: document.getElementById("carColor").value
    };

    console.log(car);
}

function loadCar(num) {
    let selectedCar;

    if (num === 1) selectedCar = carObject1;
    if (num === 2) selectedCar = carObject2;
    if (num === 3) selectedCar = carObject3;

    document.getElementById("carType").value = selectedCar.cType;
    document.getElementById("carMPG").value = selectedCar.cMPG;
    document.getElementById("carColor").value = selectedCar.cColor;
}

function changeColor(num) {
    let paragraph = document.getElementById("styleParagraph");

    if (num === 1) paragraph.style.color = "red";
    if (num === 2) paragraph.style.color = "green";
    if (num === 3) paragraph.style.color = "blue";
}