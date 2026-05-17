function validate(e) {

    e.preventDefault();

    const email = document.getElementById('email');

    const pass = document.getElementById('password');

    const age = document.getElementById('age');

    const msgBox = document.getElementById('message');

    const emailValue = email.value.trim();

    const passValue = pass.value.trim();

    const ageValue = age.value.trim();

    let message = '';

    // Email regex

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Email validation

    if (!emailPattern.test(emailValue)) {

        message = 'Please enter a valid email.';

        msgBox.style.color = 'red';

        email.style.border = '2px solid red';

    } else {

        email.style.border = '2px solid green';

    }

    // Password validation

    if (passValue.length < 6) {

        message = 'Password must be at least 6 characters.';

        msgBox.style.color = 'red';

        pass.style.border = '2px solid red';

    } else {

        pass.style.border = '2px solid green';

    }

    // Age validation

    if (ageValue < 18 || ageValue === '') {

        message = 'Age must be 18 or above.';

        msgBox.style.color = 'red';

        age.style.border = '2px solid red';

    } else {

        age.style.border = '2px solid green';

    }

    // Final success

    if (

        emailPattern.test(emailValue) &&

        passValue.length >= 6 &&

        ageValue >= 18

    ) {

        message = 'Login successful!';

        msgBox.style.color = 'green';

    }

    msgBox.innerHTML = message;

}

// Form submit

document.getElementById("loginForm").onsubmit = validate;

// Real-time validation

document.getElementById("email").oninput =

    document.getElementById("password").oninput =

    document.getElementById("age").oninput =

    () => validate({ preventDefault: () => { } });