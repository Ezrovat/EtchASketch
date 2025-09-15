const WIDTH = 960;
const GAP = 0;


const container = document.querySelector(".container");

container.style.width = `${WIDTH}px`;
let gridSize;
let size;

function buildGridSquare() {

    const square = document.createElement("div");
    square.style.width = `${size}px`;
    square.style.height = `${size}px`;
    square.style.backgroundColor = getRandomRgbValue();
    return square;
    
}

function calculateDivSize() {
    const gapTotalSize = (gridSize)*GAP;
    const totalBoxSize = (WIDTH - gapTotalSize) / gridSize

    return totalBoxSize;
}

function getRandomRgbValue() {
    return `rgb(${Math.random() * 255 + 1},${Math.random() * 255 + 1},${Math.random() * 255 + 1})`;
}

function buildGrid() {
    do {
        gridSize = prompt("Chooose grid size");
        if(isNaN(gridSize)) {
            alert("Not a number!");
        }
    } while(isNaN(gridSize));

    size = calculateDivSize();
    
    for(let i = 0; i < gridSize; i++) {
        for(let j = 0; j < gridSize; j++) {
            container.append(buildGridSquare());
        }
    }
}

document.querySelector("button").addEventListener("click", () => {
    container.innerHTML = "";
    buildGrid();
    
});




