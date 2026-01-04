let display = document.getElementById("display");

function press(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    fetch("/calculate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ expression: display.value })
    })
    .then(response => response.json())
    .then(data => display.value = data.result);
}

document.addEventListener("keydown", function(event) {
    if ("0123456789+-*/.".includes(event.key)) {
        press(event.key);
    }
    if (event.key === "Enter") {
        calculate();
    }
    if (event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }
});

function startVoice() {
    let recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = function(event) {
        let speech = event.results[0][0].transcript.toLowerCase();

        speech = speech
            .replace(/plus/g, "+")
            .replace(/minus/g, "-")
            .replace(/times|multiply|into/g, "*")
            .replace(/divide|divided by/g, "/");

        display.value = speech;
        calculate();
    };

    recognition.start();
}
