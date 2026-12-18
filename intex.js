// navbar

// function menubar(){
//     document.getElementById("menubut1").style.display="none"
//     document.getElementById("menubut2").style.display="block"
//     document.getElementById("menubut2").style.height="40px"
//     document.getElementById("menubut2").style.width="40px"
//     document.getElementById("ul12").style.transform="translateX(400%)"
// }

// function menubars(){
//     document.getElementById("menubut2").style.display="none"
//     document.getElementById("menubut1").style.display="block"
//     document.getElementById("ul12").style.transform="translateX(-150%)"
// }

const slides=[
    {img:"image1.jpg",text:"Accurate detailing with on-time delivery"},
    {img:"image2.jpg",text:"We are capable of achieving toughest deadlines"},
    {img:"image3.jpg",text:"We do cost effective detailing"}
]

let current=0

function updateSlide(){
    document.getElementById("slide-image").src=slides[current].img;
    document.getElementById("slide-txt").innerHTML=slides[current].text;
}
function buttleft(){
    current=(current+1)%slides.length;
    updateSlide();
}
function buttright(){
    current=(current-1+slides.length)%slides.length;
    updateSlide();
}
setInterval(buttleft,4000)
