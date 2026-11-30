const toy = document.getElementById("toy");

let x = 0;
let y = 0;
let z = 0;
let angle = 0;

function updateToy() {
    toy.style.transform =
        `translate3d(calc(-50% + ${x}px),
        calc(-50% + ${y}px),
        ${z}px) rotateY(${angle}deg)`;
}

function speak(word) {
    speechSynthesis.cancel();

    let voice = new SpeechSynthesisUtterance(word);
    voice.lang = "en-IN";
    voice.rate = 0.9;

    speechSynthesis.speak(voice);
}

function moveUp() {
    y = Math.max(-150, y - 30);
    updateToy();
    speak("Up");
}

function moveDown() {
    y = Math.min(150, y + 30);
    updateToy();
    speak("Down");
}

function moveForward() {
    z = Math.min(250, z + 40);
    updateToy();
    speak("Forward");
}

function moveBackward() {
    z = Math.max(-250, z - 40);
    updateToy();
    speak("Backward");
}

function rotateToy() {
    angle += 90;
    updateToy();
    speak("Rotate");
}

function resetToy() {
    x = 0;
    y = 0;
    z = 0;
    angle = 0;

    updateToy();
    speak("Reset");
}