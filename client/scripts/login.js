document.addEventListener("DOMContentLoaded", () => {
    const mail = document.getElementById("mail-input")
    const password = document.getElementById("password-input")
    const submitBtn = document.getElementById("submit-btn")
    const api = "http://localhost:3000"

    submitBtn.addEventListener("click", async function () {
        if (mail.value === "" || password.value === "") {
            alert("please enter your credentials")
            return
        }

        try {
            const request = await fetch(`${api}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: mail.value,
                    password: password.value
                })
            })

            const result = await request.json()

            if (result.userId > 0) {
                sessionStorage.setItem("userId", result.userId)
                sessionStorage.setItem("otpAuth", result.otpAuth)

                if (result.otpAuth) {
                    window.location.href = "./verify.html"
                } else {
                    window.location.href = "./setup.html"
                }
            } else {
                alert("invalid credentials...")
            }
        } catch (error) {
            alert("server error")
        }
    })
})
