const birthMonth = 2;
const birthDay = 4;
const birthYear = 1996;

const counterElement = document.getElementById("contador");
const nextBirthdayElement = document.getElementById("proximo-aniversario");
const newAgeElement = document.getElementById("nova-idade");

function formatTimeUnit(value) {
    return value.toString().padStart(2, "0");
}

function getNextBirthday() {
    const now = new Date();
    const currentYear = now.getFullYear();
    let nextBirthday = new Date(currentYear, birthMonth, birthDay, 0, 0, 0);
    const hasBirthdayPassed =
        now.getMonth() > birthMonth ||
        (now.getMonth() === birthMonth && now.getDate() > birthDay);

    if (hasBirthdayPassed) {
        nextBirthday = new Date(currentYear + 1, birthMonth, birthDay, 0, 0, 0);
    }

    return nextBirthday;
}

function formatDate(date) {
    return new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    }).format(date);
}

function updateBirthdayInfo() {
    const nextBirthday = getNextBirthday();
    const nextAge = nextBirthday.getFullYear() - birthYear;

    nextBirthdayElement.textContent = formatDate(nextBirthday);
    newAgeElement.textContent = `${nextAge} anos`;

    return nextBirthday;
}

function updateCounter() {
    const now = new Date().getTime();
    const nextBirthday = updateBirthdayInfo().getTime();
    const distance = nextBirthday - now;

    if (distance <= 0) {
        counterElement.textContent = "hoje e dia de celebrar!";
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
