// gemini

let timerInterval;

//set default Inputs to handy values (start:now, End: Tommorw)
    window.onload = function(){
    const now= new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate()+1);

     // Format for datetime-local input (YYYY-MM-DDTHH:MM)
     this.document.getElementById("startDateInput").value = now.toISOString().slice(0,16);
      this.document.getElementById("endDateInput").value = tomorrow.toISOString().slice(0,16);
}

function startCustomTimer(){

    //1.get values from inputs
    const startVal = document.getElementById("startDateInput").value;
    const endVal = document.getElementById("endDateInput").value;

    // 2. validation
     if(!startVal || !endVal){
        alert("Please Select Both Start and End Date");
        return;
     }
     const startDate = new Date(startVal).getTime();
     const endDate = new Date(endVal).getTime();

     if(endDate <= startDate){
        alert("End Time Must Be After Start Time.")
        return;
     }

     // 3. clear any exitting timer to prevent multiiple timer running at once
     if (timerInterval){
        clearInterval(timerInterval);
     }

function updateTimer(){
    const now = new Date().getTime();
    
    const distanceTotal = endDate - startDate;
    const distanceCovered = now - startDate;
    const distancePending = endDate - now;

    // 1day = (24*60*60*1000) ms

    const oneDayInMillis = (24*60*60*1000);
    const oneHourInMillis =(60*60*1000);
    const oneMinuteInMillis = (60*1000) ;
    const oneSecondInMillis = 1000;


    const days = Math.floor(distancePending / (oneDayInMillis));

    const hours = Math.floor((distancePending % (oneDayInMillis))/(oneHourInMillis));

    const mins = Math.floor((distancePending % (oneHourInMillis))/(oneMinuteInMillis));

    const secs = Math.floor((distancePending % (oneMinuteInMillis))/(oneSecondInMillis));

    if (distancePending<0){
        clearInterval(timerInterval);
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";
        document.getElementById("progress-bar").style.width = "100%";
        return 0;
    }

    //populate in UI

    document.getElementById("days").innerHTML = days; 
    document.getElementById("hours").innerHTML = hours; 
    document.getElementById("minutes").innerHTML = mins; 
    document.getElementById("seconds").innerHTML = secs; 

    //calculate width percentage for progress bar

    let percentageDistance = (distanceCovered/distanceTotal)*100;

    if (percentageDistance > 100) {percentageDistance = 100;}

    if (percentageDistance < 0) {percentageDistance = 0; } 

    // set width for progress bar
    document.getElementById("progress-bar").style.width = percentageDistance + "%" ;
    
    // if(distancePending<0) {
    //     clearInterval()
    //     document.getElementById("countdown").innerHTML = "EXPIRED" ;
    //     document.getElementById("progress-bar").style.width = "100%";
    // }
}

updateTimer();
timerInterval = setInterval(updateTimer, 1000);
}

//gemini
