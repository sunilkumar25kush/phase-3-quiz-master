// Quiz Questions Array - Add your questions here
const questions = [
    {
        question: "What is the output of this code? console.log(typeof 123);",
        answers: ['"number"', '"string"', '"object"', '"undefined"'],
        correct: '"number"'
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answers: ["<!-- -->", "/* */", "//", "#"],
        correct: "//"
    },
    {
        question: "Which keyword is used to declare a variable that can be changed later?",
        answers: ["const", "var", "let", "fixed"],
        correct: "let"
    },
    {
        question: 'What will be the output? console.log(5 + "5");',
        answers: ["10", "55", "Error", "NaN"],
        correct: "55"
    },
    {
        question: "Which one is a correct JavaScript data type?",
        answers: ["float", "character", "boolean", "double"],
        correct: "boolean"
    }
];

// Variables to track quiz progress
let currentQuestionIndex = 0;
let score = 0;

// Get HTML elements
const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');

// Function to load and display a question
function loadQuestion() {
    // Check if there are more questions
    if (currentQuestionIndex < questions.length) {
        // Get the current question
        const currentQuestion = questions[currentQuestionIndex];

        // Display the question text
        questionElement.textContent = currentQuestion.question;

        // Clear previous answer buttons
        answersElement.innerHTML = '';

        // Create a button for each answer
        currentQuestion.answers.forEach(function(answer) {
            // Create button element
            const button = document.createElement('button');
            button.textContent = answer;
            button.classList = 'answer-btn';

            // Add click event to the button
            button.addEventListener('click', function() {
                handleAnswerClick(answer);
            });

            // Add button to the answers container
            answersElement.appendChild(button);
        });
    } else {
        // No more questions - go to results page
        goToResults();
    }
}

// Function to handle when user clicks an answer
function handleAnswerClick(selectedAnswer) {
    // Get the correct answer for current question
    const correctAnswer = questions[currentQuestionIndex].correct;

    // Get all answer buttons
    const allButtons = answersElement.querySelectorAll('.answer-btn');

    // Disable all buttons so user can't click again
    // allButtons.forEach(function(btn) {
    //     // btn.disabled = true;
    //     btn.style.cursor = 'not-allowed';
    // });

    // Show color feedback on buttons
    // allButtons.forEach(function(btn) {
    //     if (btn.textContent === correctAnswer) {
    //         // Make correct answer green
    //         btn.classList.add('correct');
    //     }
    //     if (btn.textContent === selectedAnswer && selectedAnswer !== correctAnswer) {
    //         // Make wrong answer red
    //         btn.classList.add('wrong');
    //     }
    // });

    // Check if the answer is correct
    if (selectedAnswer === correctAnswer) {
        score++; // Increase score by 1
    }

    // Move to next question automatically
    currentQuestionIndex++;
    // Load the next question
    loadQuestion();
}

// Function to navigate to results page
function goToResults() {
    // Navigate to results page with score information
    window.location.href = `results.html?score=${score}&total=${questions.length}`;
}

// Start the quiz by loading the first question
loadQuestion();
