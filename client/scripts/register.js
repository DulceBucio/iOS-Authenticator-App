document.addEventListener("DOMContentLoaded", () => {
    const mail = document.getElementById("mail-input")
    const password = document.getElementById("password-input")
    const submitBtn = document.getElementById("register-btn")
    const api = "http://localhost:3000"

    submitBtn.addEventListener("click", async function () {
        if (mail.value === "" || password.value === "") {
            alert("please enter the required fields")
            return
        }

        try {
            const request = await fetch(`${api}/users`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: mail.value,
                    password: password.value
                })
            })

            const result = await request.json()
            if (request.status === 200) {
                const requestQR = await fetch(`${api}/auth/setup/${result.userId}`, {
                    method: "GET",
                })
            
                const data = await requestQR.json()
                sessionStorage.setItem("userId", JSON.stringify(result.userId));
                sessionStorage.setItem("otpAuth", JSON.stringify(false));
                sessionStorage.setItem("qrImg", data.qrCodeUrl)
                window.location.href = "./setup.html"

            } else {
                alert("invalid credentials!")
            }
        } catch (error) {
            alert("server error")
        }
    })
})
