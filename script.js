const display = document.getElementById("display");
const historyDisplay = document.getElementById("historyDisplay");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");

// Load History
let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
renderHistory();

// Add Value
function appendValue(value) {
    display.value += value;
}

// Clear Display
function clearDisplay() {
    display.value = "";
    historyDisplay.textContent = "";
}

// Delete Last Character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate
function calculate() {

    if (display.value === "") return;

    try {

        const expression = display.value;
        const result = eval(expression);

        historyDisplay.textContent = expression + " =";

        display.value = result;

        history.unshift(`${expression} = ${result}`);

        if (history.length > 10) {
            history.pop();
        }

        localStorage.setItem("calcHistory", JSON.stringify(history));

        renderHistory();

    } catch (e) {

        display.value = "Error";

        setTimeout(() => {
            display.value = "";
        }, 1500);
    }
}

// Render History
function renderHistory() {

    historyList.innerHTML = "";

    history.forEach(item => {

        const li = document.createElement("li");

        li.textContent = item;

        li.onclick = () => {

            const exp = item.split("=")[0].trim();

            display.value = exp;
        };

        historyList.appendChild(li);

    });

}

// Clear History
function clearHistory() {

    history = [];

    localStorage.removeItem("calcHistory");

    renderHistory();

}

// Theme
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

// Keyboard Support
document.addEventListener("keydown", (e) => {

    if (
        (e.key >= "0" && e.key <= "9") ||
        ["+", "-", "*", "/", ".", "%"].includes(e.key)
    ) {

        appendValue(e.key);

    }

    if (e.key === "Enter") {

        calculate();

    }

    if (e.key === "Backspace") {

        deleteLast();

    }

    if (e.key === "Escape") {

        clearDisplay();

    }

});