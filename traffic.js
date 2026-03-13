// Get traffic light elements
let red = document.getElementById("red");
let yellow = document.getElementById("yellow");
let green = document.getElementById("green");

let statusText = document.getElementById("status");

// Track current light
let current = 0;

// Timer for automatic mode
let timer = null;

// States
let automaticRunning = true;
let manualMode = false;

// Turn off all lights
function clearLights() {
    red.classList.remove("active");
    yellow.classList.remove("active");
    green.classList.remove("active");
}

// Turn on one light
function setLight(light) {
    clearLights();
    light.classList.add("active");
}

// Automatic traffic cycle
function automaticCycle() {

    // Stop if automatic is off or manual mode is active
    if (!automaticRunning || manualMode) return;

    if (current === 0) {
        setLight(red);
        current = 1;
        timer = setTimeout(automaticCycle, 4000); // Red 
    }
    else if (current === 1) {
        setLight(yellow);
        current = 2;
        timer = setTimeout(automaticCycle, 2000); // Yellow
    }
    else {
        setLight(green);
        current = 0;
        timer = setTimeout(automaticCycle, 4000); // Green
        
    }
}

// Start / Stop automatic mode
function startStopAuto() {
    if (automaticRunning) {
        automaticRunning = false;
        clearTimeout(timer);
        statusText.textContent = "Automatic Mode Stopped";
    } else {
        automaticRunning = true;
        manualMode = false;
        statusText.textContent = "Automatic Mode Running";
        automaticCycle();
    }
}

// Enable manual mode
function toggleManual() {
    manualMode = true;
    automaticRunning = false;
    clearTimeout(timer);
    statusText.textContent = "Manual Mode";
}

// Manually light changing
function manualChange() {
    if (!manualMode) return;

    if (current === 0) {
        setLight(red);
        current = 1;
    }
    else if (current === 1) {
        setLight(yellow);
        current = 2;
    }
    else {
        setLight(green);
        current = 0;
    }
}

// automatic cycle starter
automaticCycle();