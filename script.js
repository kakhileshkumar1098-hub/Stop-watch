console.log(`stop watch`)

let hour=0
let min=0
let sec=0

let timer;

let running = false

function updateDisplay(){
    let h = hour < 10 ? "0" + hour : hour
    let m = hour < 10 ? "0" + min : min
    let s = hour < 10 ? "0" + sec : sec
    document.querySelector("#display").innerHTML = h +":" + m + ":" + s

}



function startTime() {
    if (running == false) {
        running = true;

        timer = setInterval(() => {
            sec++;

            if (sec == 60) {
                min++;
                sec = 0;
            }

            if (min == 60) {
                hour++;
                min = 0;
            }

            updateDisplay();
        }, 1000);
    }
}
    function stopTime(){
        if (running == true) {
            running = false
            clearInterval(timer)
          

        }
    }
    function resetTime() {
        if (running == true) {
            clearInterval(timer)
            running = false
        }
        hour = 0
        min = 0
        sec = 0

        updateDisplay()
    }

    
