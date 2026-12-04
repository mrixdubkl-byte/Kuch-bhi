
let completed = localStorage.getItem("completed") === "true";

let quizCorrect = false;

function openPage(language) {

    if (language === "Python") {

        document.getElementById("homePage").style.display = "none";

        document.getElementById("lessonPage").hidden = false;

        document.getElementById("lessonTitle").innerText =
            "🐍 Python Basics";

        updateProgress();

    } else {

        alert(language + " lessons are coming soon!");

    }
}

function goHome() {

    document.getElementById("homePage").style.display = "block";

    document.getElementById("lessonPage").hidden = true;

}

function checkAnswer(correct) {

    const result = document.getElementById("quizResult");

    if (correct) {

        result.innerText = "Correct answer! 🎉";

        result.style.color = "#75e6a0";

        quizCorrect = true;

    } else {

        result.innerText = "Not quite! Try again.";

        result.style.color = "#ff8585";

    }

}

function completeLesson() {

    if (!quizCorrect) {

        alert("Complete the quiz correctly first!");

        return;

    }

    completed = true;

    localStorage.setItem("completed", "true");

    updateProgress();

    document.getElementById("completeButton").innerText =
        "Lesson Completed ✓";

}

function updateProgress() {

    const percentage = completed ? 100 : 0;

    document.getElementById("progressText").innerText =
        percentage + "% completed";

    document.getElementById("progressFill").style.width =
        percentage + "%";

}

updateProgress();
