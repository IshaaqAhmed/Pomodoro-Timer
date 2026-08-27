
const state = {
    isRunning: false,
    timerMode: 25,
    timeLeft: 25 * 60,
    intervalID: null
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    document.getElementById('timer').textContent = formatTime(state.timeLeft);
}

updateDisplay();

function tick() {
    if (state.timeLeft > 0) {
        state.timeLeft--;
        updateDisplay();
    } else {
        clearInterval(state.intervalID);
        state.isRunning = false;
        
    }
}

document.getElementById('25button').addEventListener('click', () => {
    state.timerMode = 25;
    state.timeLeft = 25 * 60;
    updateDisplay();
});

document.getElementById('5button').addEventListener('click', () => {
    state.timerMode = 5;
    state.timeLeft = 5 * 60;
    updateDisplay();
});

document.getElementById('startbutton').addEventListener('click', () => {
    if (!state.isRunning) {
        state.isRunning = true;
        state.intervalID = setInterval(tick, 1000);
    }
});

document.getElementById('stopbutton').addEventListener('click', () => {
    if (state.isRunning) {
        clearInterval(state.intervalID);
        state.isRunning = false;
    }   
});

document.getElementById('resetbutton').addEventListener('click', () => {
    clearInterval(state.intervalID);
    state.timeLeft = state.timerMode * 60;
    state.isRunning = false;
    updateDisplay();
});

function saveState() {
    localStorage.setItem('pomodoroState', JSON.stringify(state));
}

function loadState() {
    const savedState = localStorage.getItem('pomodoroState');
    if (savedState) {
        Object.assign(state, JSON.parse(savedState));
        updateDisplay();
        if (state.isRunning) {
            state.intervalID = setInterval(tick, 1000);
        }
    }
}

loadState();








