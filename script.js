// Show or Hide Password
function showOrHidePassword(inputId, iconElement) {
    let passwordBox = document.getElementById(inputId);

    if (passwordBox.type == "password") {
        passwordBox.type = "text";
        iconElement.textContent = "🙈";
    } else {
        passwordBox.type = "password";
        iconElement.textContent = "👁️";
    }
}

// Captcha 1: Random 4-digit
function makeFourDigitCaptcha() {
    let randomNumber = Math.floor(1000 + Math.random() * 9000);
    let captchaBox = document.getElementById("captchaFourDigitBox");
    captchaBox.innerText = randomNumber;
}
makeFourDigitCaptcha();
setInterval(makeFourDigitCaptcha, 10000);

// Captcha 2: Math Captcha
let correctMathAnswer = 0;

function makeMathCaptcha() {
    let number1 = Math.floor(Math.random() * 10);
    let number2 = Math.floor(Math.random() * 10);
    correctMathAnswer = number1 + number2;

    let captchaMathBox = document.getElementById("captchaMathBox");
    captchaMathBox.innerText = number1 + " + " + number2 + " = ?";
}
makeMathCaptcha();
setInterval(makeMathCaptcha, 10000);

// Form Validation
function checkFormBeforeSubmit() {
    let inputs = document.getElementsByTagName("input");
    let genderSelected = false;
    let termsChecked = false;
    let formOk = true;

    // Hide all error messages first
    let allErrors = document.getElementsByClassName("errorMessage");
    for (let i = 0; i < allErrors.length; i++) {
        allErrors[i].style.display = "none";
    }

    // Username check
    let usernameBox = document.getElementById("inputUsername");
    let errorUsername = document.getElementById("errorUsernameEmpty");

    if (usernameBox.value.trim() == "") {
        errorUsername.style.display = "block";
        formOk = false;
    }

    // Email check
    let emailBox = document.getElementById("inputEmail");
    let errorEmail = document.getElementById("errorEmailInvalid");
    let emailPattern = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;

    if (!emailBox.value.match(emailPattern)) {
        errorEmail.style.display = "block";
        formOk = false;
    }

    // Password check
    let passwordBox = document.getElementById("inputPassword");
    let repeatPasswordBox = document.getElementById("inputRepeatPassword");

    let password = passwordBox.value.trim();
    let repeatPassword = repeatPasswordBox.value.trim();

    let passwordRules = [
        /[A-Z]/,
        /[a-z]/,
        /[0-9]/,
        /[~`!@#$%^&*()--+={}[\]|\\:;"'<>,.?/_₹]/,
        /.{10,16}/
    ];

    let passwordErrors = [
        document.getElementById("errorPasswordUppercase"),
        document.getElementById("errorPasswordLowercase"),
        document.getElementById("errorPasswordNumber"),
        document.getElementById("errorPasswordSpecial"),
        document.getElementById("errorPasswordLength")
    ];

    for (let i = 0; i < passwordRules.length; i++) {
        if (!passwordRules[i].test(password)) {
            passwordErrors[i].style.display = "block";
            formOk = false;
        }
    }

    let errorRepeat = document.getElementById("errorRepeatPassword");
    if (password != repeatPassword || repeatPassword == "") {
        errorRepeat.style.display = "block";
        formOk = false;
    }

    // Captcha checks
    let captchaBox = document.getElementById("captchaFourDigitBox");
    let captchaInput = document.getElementById("inputFourDigitCaptcha");
    let errorCaptcha1 = document.getElementById("errorCaptchaFourDigit");

    if (captchaInput.value.trim() != captchaBox.innerText) {
        errorCaptcha1.style.display = "block";
        formOk = false;
    }

    let captchaMathInput = document.getElementById("inputMathCaptcha");
    let errorCaptcha2 = document.getElementById("errorCaptchaMath");

    if (parseInt(captchaMathInput.value) != correctMathAnswer) {
        errorCaptcha2.style.display = "block";
        formOk = false;
    }

    // Gender and Checkbox check
    for (let i = 0; i < inputs.length; i++) {
        let current = inputs[i];
        if (current.type == "radio" && current.name == "userGender" && current.checked) {
            genderSelected = true;
        }
        if (current.type == "checkbox" && current.id == "checkboxAgreeTerms" && current.checked) {
            termsChecked = true;
        }
    }

    if (genderSelected == false) {
        document.getElementById("errorGenderNotSelected").style.display = "block";
    }
    if (termsChecked == false) {
        document.getElementById("errorTermsNotChecked").style.display = "block";
    }

    if (genderSelected && termsChecked && formOk) {
        alert("Account created successfully! Welcome aboard. ✅");
        return true;
    } else {
        return false;
    }
}
