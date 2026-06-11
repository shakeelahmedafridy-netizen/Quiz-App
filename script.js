document.addEventListener("DOMContentLoaded", () => {
    const startBtn = document.getElementById("start-btn");
    const nextBtn = document.getElementById("next-btn");
    const restartBtn = document.getElementById("restart-btn");
    
    const startScreen = document.getElementById("start-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const resultScreen = document.getElementById("result-screen");
    
    const questionText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");
    const currentQuestionNum = document.getElementById("current-question-num");
    const currentScoreDisplay = document.getElementById("current-score");
    const progressBar = document.getElementById("progress");
    
    const finalScoreDisplay = document.getElementById("final-score");
    const feedbackMsg = document.getElementById("feedback-msg");
    const themeToggle = document.getElementById("theme-toggle");

    let currentQuestionIndex = 0;
    let score = 0;
    let isAnswered = false;

    // Theme Toggle Logic
    const savedTheme = localStorage.getItem("theme") || "light";
    document.body.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener("click", () => {
        const currentTheme = document.body.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        document.body.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === "dark") {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }

    // Quiz Navigation Logic
    startBtn.addEventListener("click", startQuiz);
    nextBtn.addEventListener("click", nextQuestion);
    restartBtn.addEventListener("click", restartQuiz);

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        switchScreen(startScreen, quizScreen);
        updateScoreDisplay();
        loadQuestion();
    }

    function loadQuestion() {
        isAnswered = false;
        nextBtn.disabled = true;
        const currentQuestion = questions[currentQuestionIndex];
        
        // Update UI counters
        currentQuestionNum.innerText = currentQuestionIndex + 1;
        
        // Update progress bar
        const progressPercentage = ((currentQuestionIndex) / questions.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Render question
        questionText.innerText = currentQuestion.question;
        
        // Render options
        optionsContainer.innerHTML = "";
        currentQuestion.options.forEach((option, index) => {
            const optionElement = document.createElement("div");
            optionElement.classList.add("option");
            optionElement.innerText = option;
            optionElement.dataset.index = index;
            optionElement.addEventListener("click", () => selectOption(optionElement, index));
            optionsContainer.appendChild(optionElement);
        });
    }

    function selectOption(selectedElement, selectedIndex) {
        if (isAnswered) return;
        isAnswered = true;

        const currentQuestion = questions[currentQuestionIndex];
        const correctIndex = currentQuestion.correct;
        
        const allOptions = optionsContainer.children;
        
        // Disable all options
        for (let i = 0; i < allOptions.length; i++) {
            allOptions[i].classList.add("disabled");
            
            // Highlight the correct answer automatically
            if (i === correctIndex) {
                allOptions[i].classList.add("correct");
                allOptions[i].innerHTML += ' <i class="fas fa-check-circle"></i>';
            }
        }

        // Handle user selection
        if (selectedIndex === correctIndex) {
            score++;
            updateScoreDisplay();
        } else {
            selectedElement.classList.add("wrong");
            selectedElement.innerHTML += ' <i class="fas fa-times-circle"></i>';
        }

        nextBtn.disabled = false;
        
        // Change button text if it's the last question
        if (currentQuestionIndex === questions.length - 1) {
            nextBtn.innerHTML = 'Finish Quiz <i class="fas fa-flag-checkered"></i>';
        } else {
            nextBtn.innerHTML = 'Next Question <i class="fas fa-arrow-right"></i>';
        }
    }

    function nextQuestion() {
        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            loadQuestion();
        } else {
            showResults();
        }
    }

    function showResults() {
        // Update progress bar to 100%
        progressBar.style.width = "100%";
        
        setTimeout(() => {
            switchScreen(quizScreen, resultScreen);
            finalScoreDisplay.innerText = score;
            
            // Provide feedback based on score
            const percentage = (score / questions.length) * 100;
            if (percentage === 100) {
                feedbackMsg.innerText = "Perfect! You're a coding master!";
                feedbackMsg.style.color = "var(--success-color)";
            } else if (percentage >= 80) {
                feedbackMsg.innerText = "Great job! You know your stuff.";
                feedbackMsg.style.color = "var(--primary-color)";
            } else if (percentage >= 50) {
                feedbackMsg.innerText = "Not bad, but there's room for improvement.";
                feedbackMsg.style.color = "var(--secondary-color)";
            } else {
                feedbackMsg.innerText = "Keep practicing! You'll get better.";
                feedbackMsg.style.color = "var(--danger-color)";
            }
        }, 500);
    }

    function restartQuiz() {
        switchScreen(resultScreen, startScreen);
    }

    function updateScoreDisplay() {
        currentScoreDisplay.innerText = score;
    }

    function switchScreen(fromScreen, toScreen) {
        fromScreen.classList.remove("active");
        setTimeout(() => {
            toScreen.classList.add("active");
        }, 300); // slight delay for smooth transition
    }
});
