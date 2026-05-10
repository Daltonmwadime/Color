// Wait for the DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function() {
    
    // Select elements using getElementById
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    /**
     * Generates a random hexadecimal color code.
     * Logic: Multiply a random number by 16.7 million (the color range) 
     * and convert it to a base-16 string.
     */
    function getRandomColor() {
        const randomColor = Math.floor(Math.random() * 16777215).toString(16);
        return "#" + randomColor.padStart(6, '0'); 
    }

    // Add event listener to the button
    changeColorBtn.addEventListener("click", function() {
        const newColor = getRandomColor();
        
        // Update the background color property of the colorBox element
        colorBox.style.backgroundColor = newColor;
    });
});