// This waits until the page loads.
window.onload = function()
{
    // This finds the form and runs code when it submits.
    document.getElementById("warForm").onsubmit = function(event)
    {
        // This stops the page from refreshing.
        event.preventDefault();

        // This starts the game.
        playGame();
    };
};

// This function runs the card game.
function playGame()
{
    // Get name from textbox.
    let playerName =
    document.getElementById("playerName").value;

    // Check if player entered name.
    if(playerName == "")
    {
        // Tell player enter name.
        document.getElementById("validationMessage").innerHTML =
        "Please enter your name.";

        // Stop function.
        return;
    }

    // Clear validation text.
    document.getElementById("validationMessage").innerHTML =
    "";

    // Random number 1 through 13.
    let playerCard =
    Math.floor(Math.random() * 13) + 1;

    // Random number 1 through 13.
    let casinoCard =
    Math.floor(Math.random() * 13) + 1;

    // Math requirement.
    let difference =
    playerCard - casinoCard;

    // Send cards into winner checker and store returned result.
    let result =
    checkWinner(playerName, playerCard, casinoCard, difference);

    // Output result webpage.
    document.getElementById("gameResult").innerHTML =
    result;
}

// Function checks winner and returns result text.
function checkWinner(playerName, playerCard, casinoCard, difference)
{
    // Variable stores output.
    let result = "";

    // Player wins.
    if(playerCard > casinoCard)
    {
        result =
        playerName + " drew " + playerCard +
        "<br>Casino drew " + casinoCard +
        "<br>Difference: " + difference +
        "<br>YOU WIN!";
    }

    // Casino wins.
    else if(playerCard < casinoCard)
    {
        result =
        playerName + " drew " + playerCard +
        "<br>Casino drew " + casinoCard +
        "<br>Difference: " + difference +
        "<br>Casino Wins.";
    }

    // Tie game.
    else
    {
        result =
        playerName + " drew " + playerCard +
        "<br>Casino drew " + casinoCard +
        "<br>Difference: " + difference +
        "<br>WAR! PUSH!";
    }

    // Send result back to playGame.
    return result;
}