const params = new URLSearchParams(window.location.search)
const selectedCourse = params.get("course")

const courseData = {
web: {
title: "Full Stack Web Development",
video: "https://www.youtube.com/embed/UB1O30fR-EE",
modules: [
"Introduction to HTML, CSS and page structure.",
"JavaScript fundamentals and DOM manipulation.",
"Backend development and database connectivity."
]
},
python: {
title: "Python Programming Mastery",
video: "https://www.youtube.com/embed/rfscVS0vtbw",
modules: [
"Python syntax and data types.",
"Object Oriented Programming concepts.",
"Building mini real-world applications."
]
},
ai: {
title: "Artificial Intelligence Basics",
video: "https://www.youtube.com/embed/2ePf9rue1Ao",
modules: [
"Introduction to AI and machine learning.",
"Supervised and unsupervised learning.",
"AI applications in real world systems."
]
}
}

if(selectedCourse && courseData[selectedCourse]){
document.getElementById("courseTitle").innerText = courseData[selectedCourse].title
document.getElementById("moduleContent1").innerText = courseData[selectedCourse].modules[0]
document.getElementById("moduleContent2").innerText = courseData[selectedCourse].modules[1]
document.getElementById("moduleContent3").innerText = courseData[selectedCourse].modules[2]
document.getElementById("courseVideo").src = courseData[selectedCourse].video
}

function completeModule(){
let progress = parseInt(localStorage.getItem(selectedCourse)) || 0
progress += 33
if(progress > 100) progress = 100
localStorage.setItem(selectedCourse, progress)
alert("Module Completed")
}

if(document.getElementById("webProgress")){
document.getElementById("webProgress").style.width = (localStorage.getItem("web") || 0) + "%"
document.getElementById("pythonProgress").style.width = (localStorage.getItem("python") || 0) + "%"
document.getElementById("aiProgress").style.width = (localStorage.getItem("ai") || 0) + "%"
}

function saveProfile(){
localStorage.setItem("name", document.getElementById("nameInput").value)
localStorage.setItem("email", document.getElementById("emailInput").value)
alert("Profile Saved")
}

if(document.getElementById("nameInput")){
document.getElementById("nameInput").value = localStorage.getItem("name") || ""
document.getElementById("emailInput").value = localStorage.getItem("email") || ""
}

document.getElementById("searchInput")?.addEventListener("keyup", function(){
let value = this.value.toLowerCase()
document.querySelectorAll(".course-card").forEach(card=>{
card.style.display = card.innerText.toLowerCase().includes(value) ? "block" : "none"
})
})
