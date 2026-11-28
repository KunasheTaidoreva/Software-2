"use strict";

let num1 = document.querySelector("#num1");

let num2 = document.querySelector("#num2");

let button = document.querySelector("#addButton");

let result = document.querySelector("#result");

button.addEventListener("click",function(){
    if (num1.value==""||num2.value==""){
        let parent = document.querySelector("#content");
        let alert = document.createElement("p");
        alert.textContent = "!!Please enter integers in both fields!!";
        parent.appendChild(alert);
    }else{
        let first = Number(num1.value);
        let second = Number(num2.value);
        let total = first+second;
        result.textContent = total;
    }
})