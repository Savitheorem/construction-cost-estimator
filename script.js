
const form = document.getElementById("block-form");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    // Prevent the page from reloading
    event.preventDefault();

    // Collect values from the HTML form
    const wallLength = Number(
        document.getElementById("wall-length").value
    );

    const wallHeight = Number(
        document.getElementById("wall-height").value
    );

    const blockLength = Number(
        document.getElementById("block-length").value
    );

    const blockHeight = Number(
        document.getElementById("block-height").value
    );

    const blockPrice = Number(
        document.getElementById("block-price").value
    );

    // Convert block dimensions from mm to metres
    const blockLengthM = blockLength / 1000;
    const blockHeightM = blockHeight / 1000;

    // Calculate wall area
    const wallArea = wallLength * wallHeight;

    // Calculate the face area of one block
    const blockArea = blockLengthM * blockHeightM;

    // Calculate the number of blocks
    const numberOfBlocks = Math.ceil(wallArea / blockArea);

    // Calculate the total cost
    const totalCost = numberOfBlocks * blockPrice;

    // Format the cost in Nigerian naira
    const formattedCost = totalCost.toLocaleString("en-NG", {
        style: "currency",
        currency: "NGN"
    });

    // Display the calculation results
    result.innerHTML = `
        <strong>Wall Area:</strong> ${wallArea.toFixed(2)} m²
        <br>
        <strong>Number of Blocks:</strong> ${numberOfBlocks}
        <br>
        <strong>Total Cost:</strong> ${formattedCost}
    `;
});
