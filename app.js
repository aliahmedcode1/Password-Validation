var password = prompt("Enter your password");


if (password.length < 8) {
    console.log("Password too short");


} else if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
    console.log("Strong password");

} else {
    console.log("Weak password");
}
