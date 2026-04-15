function validateLogin(event) {

    if (event) event.preventDefault();

    console.log("Кнопка нажата!");

    if (!mailInput || !passInput) {
        alert("Ошибка: Проверьте, что в HTML у полей ввода стоят id='mail' и id='password'");
        return;
    }
    const mailField = document.getElementById('mail');
    const passField = document.getElementById('password');
    const mailInput = mailField;
    const passInput = passField;

    
    const rawData = localStorage.getItem('userData');
    

    if (!rawData) {
        alert("Пользователь не найден. Сначала зарегистрируйтесь!");
        return;
    }

    const user = {
        mail: email,
        pass: password
    };
    const savedData = JSON.parse(rawData);

    if (mailInput === savedData.mail && passInput === savedData.pass) {
        alert("Успешный вход!");
        window.location.href = "success.html";
    } else {
        alert("Неверная почта или пароль!");
    }
}
validateLogin()

