// Handling the signup form submission
const signupForm = document.getElementById('signup-form');
signupForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const mobilenumber = document.getElementById('mobilenumber').value;
    const password = document.getElementById('password').value;

    const userData = {
        name,
        username,
        email,
        mobilenumber,
        password
    };

    fetch('http://localhost:3001/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
    })
    .then((response) => response.json())
    .then((data) => {
        alert(data.message);
        if (data.user) {
            console.log('User created:', data.user);
        }
    })
    .catch((error) => {
        console.error('Error:', error);
    });
});

// Handling the signin form submission
const signinForm = document.getElementById('signin-form');
signinForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const username = document.getElementById('signin-username').value;
    const password = document.getElementById('signin-password').value;

    const loginData = {
        username,
        password
    };

    fetch('http://localhost:3001/signin', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData)
    })
    .then((response) => response.json())
    .then((data) => {
        alert(data.message);
        if (data.data) {
            console.log('User logged in:', data.data);
        }
    })
    .catch((error) => {
        console.error('Error:', error);
    });
});
