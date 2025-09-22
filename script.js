var timerText = document.querySelector('#timer-text')
var timerInMins = document.querySelector('#timer-in-mins')
var startBtn = document.querySelector('#start-btn')
var resetBtn = document.querySelector('#reset-btn')
var timerStatus = document.querySelector('#timer-status')

var isRunning = false
var timer = null
var totalSeconds = 0

startBtn.addEventListener('click',()=>{
    if(!isRunning && startBtn.innerHTML === 'Start'){
        if(timerInMins.value === ''){
            alert('You have not entered minutes. Please Enter it!!!')
            return
        }
        totalSeconds = Number.parseInt(timerInMins.value)*60
        showTimer()
        startBtn.style.background = 'darkorange'
        startBtn.style.border = '2px solid darkorange'
    }
    else if(isRunning && startBtn.innerHTML === 'Pause'){
        clearInterval(timer)
        isRunning = false
        startBtn.innerHTML = 'Resume'
        startBtn.style.background = 'darkgreen'
        startBtn.style.border = '2px solid darkgreen'
        timerStatus.innerHTML = 'Timer Paused...'
    }
    else if(!isRunning && startBtn.innerHTML === 'Resume'){
        showTimer()
        startBtn.style.background = 'darkorange'
    startBtn.style.border = '2px solid darkorange'
    }
})

resetBtn.addEventListener('click',()=>{
    if(timer){
        clearInterval(timer)
    }
    timerText.innerHTML = '00:00'
    timerInMins.value = ''
    startBtn.innerHTML = 'Start'
    timerStatus.innerHTML = 'Timer is Ready :)'
    isRunning = false
    totalSeconds = 0
    timer = null
    startBtn.style.background = 'blue'
    startBtn.style.border = '2px solid blue'
})

function showTimer(){
    timer = setInterval(()=>{
        let mins = Number.parseInt(totalSeconds/60)
        let seconds = totalSeconds%60
        totalSeconds -= 1
        if(totalSeconds<0){
            clearInterval(timer)
            timerStatus.innerHTML = 'Time Up!!!'
        }
        mins = mins <10 ? `0${mins}` : mins
        seconds = seconds < 10 ? `0${seconds}` : seconds
        timerText.innerHTML = `${mins}:${seconds}`
    },1000);
    startBtn.innerHTML = 'Pause'
    isRunning = true
    timerStatus.innerHTML = 'Timer Started...'
}