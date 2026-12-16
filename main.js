function validateSignup(name, email, password) {
    if (!name || !email || !password) {
        return "Error: All fields are required.";
    }

    if (password.length < 8) {
        return "Error: Password must be at least 8 characters long.";
    }

    return "Signup successful!";
}

console.log(validateSignup("John", "john@email.com", "mypassword"));