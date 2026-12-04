
let completed = 0;

function openPage(language) {
    alert("You selected " + language);
}

function completeLesson() {
    if (completed === 0) {
        completed = 1;

        document.getElementById("progress").innerText =
            "100% completed";

        document.getElementById("progressFill").style.width =
            "100%";
    }
}
