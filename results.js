// Get the score from URL parameters
// URL will look like: results.html?score=4&total=5
const urlParams = new URLSearchParams(window.location.search);
const score = urlParams.get('score');
const total = urlParams.get('total');

// Get HTML elements
const scoreElement = document.getElementById('score');
const restartButton = document.getElementById('restartBtn');

// Display the score
scoreElement.textContent = `You got ${score} out of ${total} correct!`;

// When user clicks the Restart Quiz button
restartButton.addEventListener('click', function() {
    // Navigate back to the start page
    window.location.href = 'index.html';
});
