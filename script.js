const redRange = document.getElementById("redRange");
const greenRange = document.getElementById("greenRange");
const blueRange = document.getElementById("blueRange");

const redInput = document.getElementById("redInput");
const greenInput = document.getElementById("greenInput");
const blueInput = document.getElementById("blueInput");

const colorPicker = document.getElementById("colorPicker");

const colorBox = document.getElementById("colorBox");
const rgbValue = document.getElementById("rgbValue");
const hexValue = document.getElementById("hexValue");

function updateColor(r, g, b) {
    const rgb = `rgb(${r}, ${g}, ${b})`;
    colorBox.style.backgroundColor = rgb;
    rgbValue.textContent = rgb;

    const hex = "#" +
        Number(r).toString(16).padStart(2, "0") +
        Number(g).toString(16).padStart(2, "0") +
        Number(b).toString(16).padStart(2, "0");

    hexValue.textContent = hex.toUpperCase();
    colorPicker.value = hex;
}

function syncFromRange() {
    redInput.value = redRange.value;
    greenInput.value = greenRange.value;
    blueInput.value = blueRange.value;

    updateColor(redRange.value, greenRange.value, blueRange.value);
}

function syncFromInput() {
    redRange.value = redInput.value;
    greenRange.value = greenInput.value;
    blueRange.value = blueInput.value;

    updateColor(redInput.value, greenInput.value, blueInput.value);
}

function syncFromColorPicker() {
    const hex = colorPicker.value;

    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);

    redRange.value = redInput.value = r;
    greenRange.value = greenInput.value = g;
    blueRange.value = blueInput.value = b;

    updateColor(r, g, b);
}

redRange.addEventListener("input", syncFromRange);
greenRange.addEventListener("input", syncFromRange);
blueRange.addEventListener("input", syncFromRange);

redInput.addEventListener("input", syncFromInput);
greenInput.addEventListener("input", syncFromInput);
blueInput.addEventListener("input", syncFromInput);

colorPicker.addEventListener("input", syncFromColorPicker);
