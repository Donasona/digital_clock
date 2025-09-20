// const hour=document.getElementById("hour")
// const minute=document.getElementById("minute")
// const second=document.getElementById("second")
// const amp=document.getElementById("ampm")

// function updateclock(){
//     let h= new Date().getHours();
//     let m=new Date().getMinutes();
//     let s=new Date().getSeconds();

//     let am = h >= 12 ? "PM" : "AM";

//     h=h<10?"0"+h:h;
//     m=m<10?"0"+m:m;
//     s=m<10?"0"+s:s;

//     hour.innerText=h;
//     minute.innerText=m;
//     second.innerText=s;
//     amp.innerText=am;
//     setInterval(()=>{
// updateclock()
//     },1000)
// }
// updateclock()
const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");
const amp = document.getElementById("ampm");

function updateClock() {
    let h = new Date().getHours();
    let m = new Date().getMinutes();
    let s = new Date().getSeconds();

    let am = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12; // convert to 12-hour format

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    hour.innerText = h;
    minute.innerText = m;
    second.innerText = s;
    amp.innerText = am;
}

// Call every second
setInterval(updateClock, 1000);
updateClock();
