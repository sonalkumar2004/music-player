
const keys = ["Q","W","E","R","T","Y","U","I","O","P","C","V","B","N","M"];


let audioCtx;

function playSound(freq) {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.frequency.value = freq;
    osc.type = "sine";

    gain.gain.value = 0.3;

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
}


const freqMap = {
    Q: 261, W: 273, E: 299, R: 311, T: 329,
    Y: 349, U:  369, I:  392, O: 415, P: 440,
    C:  466, V:  493, B: 480, N: 329, M: 546
      

};

const board = document.getElementById("keyboard");

keys.forEach(k => {
    const div = document.createElement("div");
    div.classList.add("key");
    div.textContent = k;
    div.dataset.key = k;

    
    div.addEventListener("click", () => {
        playSound(freqMap[k]);
        activateKey(div);
    });

    board.appendChild(div);
});


function activateKey(element) {
    element.classList.add("active");
    setTimeout(() => element.classList.remove("active"), 150);
}


window.addEventListener("keydown", (e) => {
    const key = e.key.toUpperCase();
    if (freqMap[key]) {
        playSound(freqMap[key]);

        const btn = document.querySelector(`.key[data-key="${key}"]`);
        if (btn) activateKey(btn);
    }
});
