const loginform = document.getElementById("loginform") 
loginform.addEventListener("submit",(event)=>{
    event.preventDefault()

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    console
    if(email === "admin1@gmail.com" && password === "1234567"){
        const payload ={
            email,
            rol: "admin",
            exp: Date.now() + (60000*15)
        }
        const token=btoa (JSON.stringify(payload))
        localStorage.setItem("token",token)
        window.location.href="src/admin/admin.html"
    }
})