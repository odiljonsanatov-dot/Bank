let out = document.querySelector(".right-box");
let API = "https://69df4cd0d6de26e11929112a.mockapi.io/"

if (out) {
    out.onclick = () => {
        window.location.href = "login.html";
    };
} else {
    console.error("Элемент .right-box не найден на странице!");
}

fetch("https://69df4cd0d6de26e11929112a.mockapi.io/", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(users)
})
.then(response => response.json())
.then(data => {
    console.log("Server response:", data);
})
.catch(error => console.error("Error:", error));

const users = {
    mail: "email",
    pass: "password",
    name: "name",
    surname: "surname"
};
