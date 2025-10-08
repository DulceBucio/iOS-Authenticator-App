document.addEventListener("DOMContentLoaded", () => {
    const api = "http://localhost:3000"
    const verifyBtn = document.getElementById("verify-btn")

    const otp = document.getElementById("otp-input")
    const userId = JSON.parse(sessionStorage.getItem("userId"));
    const otpAuth = JSON.parse(sessionStorage.getItem("otpAuth"));

    verifyBtn.addEventListener("click", async function () {
        if (otp.value === "") {
            alert("no one time password provided...")
            return
        }

        try {
            const request = await fetch(`${api}/auth/verify`, {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({
                    userId,
                    token: otp.value,
                    otpAuth: otpAuth
                })
            })
            console.log(request.status)
            if (request.status === 200) {
                window.location.href = "./success.html"
            } else {
                alert("invalid otp!")
            }
        } catch (error) {
            alert("something went wrong...")
        }
    })
    
});
