let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;
let timer = null;

function start() {
    if (timer !== null) return;

    timer = setInterval(() => {
            ms++;

    if (ms == 100) {
        ms = 0;
        sec++;
}

    if (sec == 60) {
        sec = 0;
        min++;
}

    if (min == 60) {
        min = 0;
        hr++;
}

    document.getElementById("display").innerText =
            String(hr).padStart(2, "0") + ":" +
            String(min).padStart(2, "0") + ":" +
            String(sec).padStart(2, "0") + ":" +
            String(ms).padStart(2, "0");

}, 10);
}

function stop() {
    clearInterval(timer);
    timer = null;
}
function reset() {
    clearInterval(timer);
    timer = null;

    hr = 0;
    min = 0;
    sec = 0;
    ms = 0;

    document.getElementById("display").innerText = "00:00:00:00";
}