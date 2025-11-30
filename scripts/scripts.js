/****************** YOUR NAME: Isaac Jenkins 000986996 CRPG 213 ******************/

/****************** create variables ******************/
// initial values
let modelName = "XYZ";
let duration = 0;


/****************** helper function ******************/
// helper function to recalculate total cost
function recalculate() {
    let costLabel = document.getElementById("calculated-cost");

    let totalCost = 0;

    if (modelName === "XYZ") {
        totalCost = duration * 100;
    } else if (modelName === "CPRG") {
        totalCost = duration * 213;
    }

    // format as 2 decimal places to represent currency
    costLabel.innerHTML = totalCost.toFixed(2);
}


/****************** model button logic ******************/
// variable for the "Switch Model" pseudo-button
let modelButton = document.getElementById("model-button");

function changeModel() {
    let modelText = document.getElementById("model-text");

    if (modelName === "XYZ") {
        modelName = "CPRG";
        modelText.innerHTML = "Model CPRG";
    } else {
        modelName = "XYZ";
        modelText.innerHTML = "Model XYZ";
    }

    recalculate();
}

// attach the event listener so the function runs on click
modelButton.addEventListener("click", changeModel);


/****************** duration button logic ******************/
// variable for the "Change Duration" pseudo-button
let durationButton = document.getElementById("duration-button");

function changeDuration() {
    let durationText = document.getElementById("duration-text");

    let newDuration = prompt("Enter the number of days you would like to book the robot for:");

    // if user presses Cancel, do nothing
    if (newDuration === null) {
        return;
    }

    // convert input to a number and handle invalid values by resetting to 0
    duration = Number(newDuration);
    if (isNaN(duration) || duration < 0) {
        duration = 0;
    }

    durationText.innerHTML = duration;
    recalculate();
}

// attach event listener so the function runs on click
durationButton.addEventListener("click", changeDuration);