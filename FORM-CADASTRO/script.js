// Captura o formulário pelo ID
const form = document.getElementById("form");

// Captura os inputs do formulário
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const passwordconfirmation = document.getElementById("password-confirmation");

// Evento disparado ao enviar o formulário
form.addEventListener("submit", (event) => {
    // Impede o comportamento padrão do formulário (recarregar a página)
    event.preventDefault();

    // Chama a função que valida todos os campos
    checkForm();
});

// Validação ao sair do campo (blur)
username.addEventListener("blur", checkInputUsername);
email.addEventListener("blur", checkInputEmail);
password.addEventListener("blur", checkInputPassword);
passwordconfirmation.addEventListener("blur", checkInputPasswordConfirmation);

// Valida o campo nome de usuário
function checkInputUsername() {
    const usernameValue = username.value;
    
    if (usernameValue === "") {
        errorInput(username, "O nome de usuário é obrigatório.");
    } else {
        // Remove o estado de erro
        const formItem = username.parentElement;
        formItem.className = "form-content";
    }
}

// Valida o campo email
function checkInputEmail() {
    const emailValue = email.value;
    
    if (emailValue === "") {
        errorInput(email, "O e-mail é obrigatório.");
    } else { 
        const formItem = email.parentElement;
        formItem.className = "form-content";
    }
}

// Valida o campo senha
function checkInputPassword() {
    const passwordValue = password.value;

    if (passwordValue === "") {
        errorInput(password, "A senha é obrigatória.");
    } else if (passwordValue.length < 8) {
        errorInput(password, "A senha deve ter no mínimo 8 caracteres.");
    } else {
        const formItem = password.parentElement;
        formItem.className = "form-content";
    }
}

// Valida a confirmação da senha
function checkInputPasswordConfirmation() {
    const passwordValue = password.value;
    const confirmationPasswordValue = passwordconfirmation.value;

    if (confirmationPasswordValue === "") {
        errorInput(passwordconfirmation, "A confirmação de senha é obrigatória.");
    } else if (confirmationPasswordValue !== passwordValue) {
        errorInput(passwordconfirmation, "As senhas não coincidem.");
    } else {
        const formItem = passwordconfirmation.parentElement;
        formItem.className = "form-content";
    }
}

// Exibe mensagem de erro em um campo
function errorInput(input, message) {
    const formItem = input.parentElement;
    const textMessage = formItem.querySelector("a");

    // Define a mensagem de erro
    textMessage.innerText = message;

    // Aplica a classe de erro
    formItem.className = "form-content error";
}

// Verifica se todo o formulário está válido
function checkForm() {

    // Executa todas as validações
    checkInputUsername();
    checkInputEmail();
    checkInputPassword();
    checkInputPasswordConfirmation();

    // Seleciona todos os campos do formulário
    const formItems = form.querySelectorAll(".form-content");

    // Verifica se nenhum campo possui erro
    const isValid = [...formItems].every((item) => { 
        return item.className === "form-content";
    });

    console.log(isValid);

    // Se estiver tudo válido, envia o formulário
    if (isValid) {
        alert("FORMULÁRIO ENVIADO!");
    }
}
