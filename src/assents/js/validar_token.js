const token = localStorage.getItem("token")

if(!token){
    window.location.href="login.html"
}else{
    const payload = JSON.parse(token)
    if(Date.now > payload.exp){
        alert("tu sesion termino")
        window.location.href="login.html"
    }
}