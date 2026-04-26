const eventDate = new Date("2026-11-10T19:00:00");
const counterElement = document.getElementById("contador");

function formatTimeUnit(value) {
    return value.toString().padStart(2, "0");
}

function updateCounter() {
    const now = new Date().getTime();
    const target = eventDate.getTime();
    const distance = target - now;

    if (distance <= 0) {
        counterElement.textContent = "agora!";
        return;
    }

    const day = 1000 * 60 * 60 * 24;
    const hour = 1000 * 60 * 60;
    const minute = 1000 * 60;
    const second = 1000;

    const days = Math.floor(distance / day);
    const hours = Math.floor((distance % day) / hour);
    const minutes = Math.floor((distance % hour) / minute);
    const seconds = Math.floor((distance % minute) / second);

    counterElement.textContent = `${days}d ${formatTimeUnit(hours)}h ${formatTimeUnit(minutes)}m ${formatTimeUnit(seconds)}s`;
}

updateCounter();
setInterval(updateCounter, 1000);
