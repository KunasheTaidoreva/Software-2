"use strict";

const students= [
    {
        name:"John",
        age:20,
        course:"IT"
    },
    {
        name:"Kunashe",
        age:24,
        course:"Maths"
    }
]

let list=document.querySelector("#studentList");

students.forEach(function(student){
    let paragraph =document.createElement("p");
    paragraph.textContent=(student.name+" does "+student.course);
    list.appendChild(paragraph);
})

let hideButton = document.querySelector("#hideButton");

hideButton.addEventListener("click", function() {

    if (list.style.display === "none") {
        list.style.display = "block";
        hideButton.textContent = "Hide Students";
    } else {
        list.style.display = "none";
        hideButton.textContent = "Show Students";
    }

});

let heading = document.querySelector("#studentHeading");

heading.addEventListener("mouseover", function() {
    heading.style.color = "red";
});

heading.addEventListener("mouseout", function() {
    heading.style.color = "black";
});