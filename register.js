var userName=document.querySelector("#userName")
var email=document.querySelector("#email")
var password=document.querySelector("#password")
var registerbtn=document.querySelector("#registerbtn")

registerbtn.addEventListener("click",function(e){
e.preventDefault()
if(userName.value === "" || email.value ==="" || password.value ===""){
    alert("Please fill all feilds!")
}else{
    localStorage.setItem("userName",userName.value)
     localStorage.setItem("userEmail",email.value)
      localStorage.setItem("password",password.value)
      confirm("Acount created successfully")

      setTimeout(()=>{
        window.location= "login.html"
      },100)
}
})

