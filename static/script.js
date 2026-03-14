let display = document.getElementById("display");

let recognition = new webkitSpeechRecognition();
recognition.lang = "en-US";
recognition.continuous = true;

recognition.onresult = function(event){

    let speech = event.results[event.results.length-1][0].transcript.toLowerCase();

    console.log("User said:", speech);

    // Wake word
    if(speech.includes("hey cat")){
        alert("🐱 Cat is listening...");
        return;
    }

    // Convert voice to operators
    speech = speech
        .replace("plus","+")
        .replace("minus","-")
        .replace("times","*")
        .replace("multiply","*")
        .replace("divide","/")
        .replace("divided by","/");

    display.value = speech;

    calculate();
}

recognition.start();