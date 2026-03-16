let display = document.getElementById("display")
let status = document.getElementById("status")

function press(value){
    display.value += value
}

function clearDisplay(){
    display.value = ""
}

function backspace(){
    display.value = display.value.slice(0,-1)
}

function calculate(){

fetch("/calculate",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
expression:display.value
})
})
.then(res=>res.json())
.then(data=>{
display.value = data.result
})

}

function startVoice(){

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

let recognition = new SpeechRecognition()

recognition.lang = "en-US"

status.innerText = "🎤 Listening..."

recognition.onresult = function(event){

let speech = event.results[0][0].transcript.toLowerCase()

console.log(speech)

speech = speech
.replace("plus","+")
.replace("minus","-")
.replace("times","*")
.replace("multiply","*")
.replace("divide","/")
.replace("divided by","/")

display.value = speech

calculate()

}

recognition.start()

}