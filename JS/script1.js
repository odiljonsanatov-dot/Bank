 let btn = document.querySelector('.btn-box');

let API = "https://69df4cd0d6de26e11929112a.mockapi.io/"

function validateAndRedirect() {

    const email = document.getElementById('email');
    const name = document.getElementById('name');
    const surname = document.getElementById('surname');
    const password = document.getElementById('password');

    btn.onclick = () => {
        if (email === "" || name === "" || surname === "" || password === "") {
            alert("Заполните все поля!");
        } else {
            const user = {
                mail: email,
                pass: password,
                name: name,
                surname: surname
            };

            const API_PREFIX = "https://69df4cd0d6de26e11929112a.mockapi.io";
            function addUser() {
                fetch(`${API_PREFIX}/UserData`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log("User created:", data);
                    })
                    .catch(err => console.error("Error:", err));
            }
            addUser();

            localStorage.setItem('userData', JSON.stringify(user));

            alert("Регистрация успешна!");
            window.location.href = "success.html";
        }

        const Wellcom = document.createElement("h2")
        Wellcom.classList.add("hi")
        Wellcom.textContent("Добро пожаловать," + users.name + users.surname)
        Wellcom.style.fontSize("48px")
        Wellcom.style.fontFamily("Gilroy")
        Wellcom.style.fontWeight("700px")
    }
}
validateAndRedirect() 

