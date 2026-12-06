console.log("hello world")
const username = document.getElementById("user2") // login username
const password = document.getElementById("pass2") // login password
const username1 = document.getElementById("user1")
const password1 = document.getElementById("pass1")
const login = document.getElementById("log")
const register = document.getElementById("reg")
 const seenbtn = document.getElementById("image1")
 const seenbtn1 =document.getElementById("image2")
 const step1 = document.getElementById("step1")
  const step2 = document.getElementById("step2")
 const box2 = document.getElementById("box2")
 const form2 = document.getElementById("form2")
const sender = document.getElementById("finish")
 let store;
 let store1;
 let getvalue = localStorage.getItem("value")
 let getvalue1 = localStorage.getItem("value1")
let getvalue2 = localStorage.getItem("value2")
 let getvalue3 = localStorage.getItem("value3")
let getvalue4 = localStorage.getItem("value4")
 const forgetbtn = document.getElementById("backup1")


 console.log(getvalue,getvalue1)
login.addEventListener("click",() =>{
 if(username.value =="" || password.value ==""){
  sender.textContent =  "Please enter ur full details"
 }else if(username.value.length > 10)  {
    
  sender.textContent  = "ur username is too long"
    
  }else if(username.value.length < 6) {
   
  sender.textContent =   "ur username is too short"
    
  }else if(password.value.length > 12){
   sender.textContent = "ur password is too long"
  }else if(password.value.length < 6) {
  sender.textContent =   "ur password is too short"
  }else{
   // location.assign("/backup/excuse.html")
  }
  if(username.value == getvalue && password.value == getvalue1) {
    location.assign("/method2/porto.html")
  }else if(password.value == getvalue2 || password.value == getvalue3 || password.value == getvalue4){
 location.assign("/method2/porto.html")
  }
  else{
    sender.textContent = "ACCOUNT DOESNT FOUND"
  }
 
  username.value="";
 password.value="";

})


register.addEventListener("click",() =>{
 if(username1.value =="" || password1.value ==""){
  sender.textContent = "Please enter ur full details"
 }else if(username1.value.length > 10)  {
    
  sender.textContent = "ur username is too long"
    
  }else if(username1.value.length < 6) {
    sender.textContent = "ur username is too short"
    
  }else if(password1.value.length > 12){
    sender.textContent = "ur password is too long"
  }else if(password1.value.length < 6) {
  sender.textContent = "ur password is too short"
  }else{
    location.assign("/backup/excuse.html")
  }
 
function storage() {
  store = localStorage.setItem("value",username1.value)
  store1 = localStorage.setItem("value1",password1.value)
}
 storage()
  username1.value="";
 password1.value="";

})
seenbtn.addEventListener("click",() =>{
  if(seenbtn.classList.contains("fcase")) {
      seenbtn.classList.remove("fcase")
      seenbtn.classList.add("Scase")
      seenbtn.src = "../images/seen.png"
     password.type = "text"
     
  }else{
    seenbtn.classList.remove("Scase")
      seenbtn.classList.add("fcase")
      seenbtn.src = "../images/unseen.png"
      password.type = "password"
    
  }
})
seenbtn1.addEventListener("click",() =>{
  if(seenbtn1.classList.contains("fcase")) {
      seenbtn1.classList.remove("fcase")
      seenbtn1.classList.add("Scase")
      seenbtn1.src = "../images/seen.png"
      password1.type = "text"
  }else{
      seenbtn1.classList.remove("Scase")
      seenbtn1.classList.add("fcase")
      seenbtn1.src = "../images/unseen.png"
      password1.type = "password"
  }
})

 forgetbtn.addEventListener("click", (e)=>{
  e.preventDefault(); // only run acc to js
  if(username.value == "") {
    sender.textContent = "please enter ur username"
  }else{
    location.assign("/method2/trim1.html")
    forgetbtn.href = "/method2/trim1.html"
  }
 })
form2.addEventListener("click",() =>{
   box2.style.display = "none"
})
box2.addEventListener("click",() => {
  form2.style.display = "none"
})