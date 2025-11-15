var email=document.querySelector("#email")
var password=document.querySelector("#password")
var loginbtn=document.querySelector("#loginbtn")

var getemail = localStorage.getItem("userEmail")
var getpassword = localStorage.getItem("password")

loginbtn.addEventListener("click",function(e){
    e.preventDefault()
    if(email.value === "" || password.value === ""){
        alert("please fill all feilds")
    }else{
    if(email.value && email.value.trim() === getemail.trim() && password.value && password.value.trim() === getpassword.trim()){
        setTimeout(()=>{
        window.location= "index.html"
      },100)
    }else{
        alert("password or email isn't correct")
    }
    }
})
