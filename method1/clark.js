console.log("hi buddy")
const button = document.getElementById("sumbit")
const unseen1 = document.getElementById("image1")
const unseen2 = document.getElementById("image2")
const unseen3 = document.getElementById("image3")
const password1 = document.getElementById("password1")
const password2 = document.getElementById("password2")
const password3= document.getElementById("password3")
const sender = document.getElementById("sender1")
button.addEventListener("click",() =>{
    if(password1.value ==""||password2.value =="" || password3.value=="") {
     sender.textContent = 'please fullfil all details'
    }else if(password1.value.length > 12){
    sender.textContent = "ur password is too long"
  }else if(password1.value.length < 6) {
   sender.textContent = "ur password is too short"
  }else if(password2.value.length > 12){
   sender.textContent = "ur password is too long"
  }else if(password2.value.length < 6) {
    sender.textContent = "ur password is too short"
  }else if(password3.value.length > 12){
    sender.textContent = "ur password is too long"
  }else if(password3.value.length < 6) {
   sender.textContent = "ur password is too short"
  }else{
    location.assign("/method2/porto.html")
  }
  function storage() {
  const value = localStorage.setItem("value2",password1.value)
   const value1 = localStorage.setItem("value3",password2.value)
    const value2 = localStorage.setItem("value4",password3.value)
}
storage()
})
unseen1.addEventListener("click",() =>{
    if(unseen1.classList.contains("fcase")) {
        unseen1.classList.remove("fcase")
        unseen1.classList.add("Scase")
        unseen1.src = "/images/seen.png"
        password1.type = "text"
    }else{
    
      unseen1.classList.remove("Scase")
      unseen1.classList.add("fcase")
      unseen1.src = "/images/unseen.png"
      password1.type = "password"
    }
})


unseen2.addEventListener("click",() =>{
    if(unseen2.classList.contains("fcase")) {
        unseen2.classList.remove("fcase")
        unseen2.classList.add("Scase")
        unseen2.src = "/images/seen.png"
        password2.type = "text"
    }else{
    
      unseen2.classList.remove("Scase")
      unseen2.classList.add("fcase")
      unseen2.src = "/images/unseen.png"
      password2.type = "password"
    }
})
unseen3.addEventListener("click",() =>{
    if(unseen3.classList.contains("fcase")) {
        unseen3.classList.remove("fcase")
        unseen3.classList.add("Scase")
        unseen3.src = "/images/seen.png"
        password3.type = "text"
    }else{
    
      unseen3.classList.remove("Scase")
      unseen3.classList.add("fcase")
      unseen3.src = "/images/unseen.png"
      password3.type = "password"
    }
})



