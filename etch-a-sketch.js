const WIDTH = 960;
const GAP = 2;


const container = document.querySelector(".container");
container.style.gap = `${GAP}px`;
container.style.width = `${WIDTH}px`;
let gridSize;
let size;
let gap;

function buildGridSquare() {

    const square = document.createElement("div");
    square.style.width = `${size}px`;
    square.style.height = `${size}px`;
    return square;
    
}

function calculateDivSize() {
    const gapTotalSize = (gridSize)*GAP;
    const totalBoxSize = Math.floor((WIDTH - gapTotalSize) / gridSize);

    return totalBoxSize;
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




