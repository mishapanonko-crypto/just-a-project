//alert("Hello!")
//alert("It is a site with dreamcore.")
// var image = document.getElementById("image")
// image.innerHTML = `<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDyh7kaWdCUvV-c4n4PxwuaAAaqha29bDkGg&s">0111111101`
// var tests = document.getElementsByClassName("test1")
// console.log(tests);
// var tests = document.getElementsByClassName("test1")
// tests[0].textContent = "Div 1"
// tests[1].textContent = "Div 2"
// tests[2].textContent = "Div 3"
// tests[3].textContent = "Div 4"
//var tests1 = document.querySelectorAll("test1")

// var test1 = document.querySelector(".testId")
// var btn1 = document.querySelector("#btn-1")
// btn1.addEventListener("click", () => { 
//     var name = prompt("Твоє поганяло:") 
//     test1.innerHTML = `Hello <b> ${name} </b>`
// })
// btn1.addEventListener("click", () => {
//  var code  = prompt("Введи код") 
//  if (code == "1234") {
//     test1.innerHTML = `<img src="https://lens.usercontent.google.com/image?vsrid=COeTsb73jb-XzQEQAhgBIiRiNzM1ZWE3Zi1hM2M2LTQxYmEtYmMxNy0yZGFiZTA2OGUyOGYyBiICd2UoBDiR7Y6wiMKSAw&gsessionid=8n6u46CDwuPuevWQSb89vbV4uHhbzuxJ0Qu3iZHRPGmBHVb6SMIfYw">`
//  }  
//  else {
//     alert("False")
//  }
// })
// const btn1 = document.querySelector("#btn-1")


// const txt1 = document.querySelector("#txt-1")


// btn1.addEventListener("click", () => {
//     var username = prompt("Enter username")
//     var password = prompt("Enter password")


//     if (username == "ВареникЗКартоплею") {
//         if (password == "ВареникЗГрибами") {
//             txt1.innerHTML = "Welcome"
//         }
//         else {
//             alert("Password is incorrect!")
//         }
//     }
//     else {
//         alert("Username is incorrect!")
//     }
// })

// var btn1 = document.querySelector("#btn-1")
// var txt = document.querySelector("#txt-1")
// btn1.addEventListener("click", () => {
// txt.innerHTML = `<img src = "file:///C:/Users/STUDENT/Downloads/vectorink-upscaled-image%20(2).png" >`   
// })

var btnClick = document.querySelector("#btn-click")
var scoreTxt = document.querySelector("#score-txt")
var upgrade1 = document.querySelector("#upgrade-1")
var upgradeAuto = document.querySelector("#upgrade-auto")


var clicks = 0
var step = 1
var autoclicks = 0


btnClick.addEventListener("click", () => {
    clicks += step
    scoreTxt.innerHTML = `Score: ${clicks}`
})

var CostUpgradeClick = 100
upgrade1.addEventListener("click", () => {
    if(clicks >= CostUpgradeClick) {
        step *= 2.0
        clicks -= CostUpgradeClick
        CostUpgradeClick *= 1.5
    }
    else {
        alert("лох тобі недостатньо кліків")
    }
})


upgradeAuto.addEventListener("click", () => {
    if (clicks >= 50) {
        autoclicks += 1
        clicks -= 50
    }
})


setInterval(() => {
    clicks += autoclicks
    scoreTxt.innerHTML = `Score: ${clicks}`
}, 1000)