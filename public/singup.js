
const signupForm = document.getElementById('signupForm');

signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const message = document.getElementById('message');

    if (!name || !email || !password) {
        message.style.color = 'red';
        message.textContent = 'All fields are required';
        return;
    }

    try {
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            message.style.color = 'red';
            message.textContent = data.message;
            return;
        }

        message.style.color = 'green';
        message.textContent = data.message;

        signupForm.reset();

    } catch (error) {
        message.style.color = 'red';
        message.textContent = 'Unable to connect to server';
        console.error(error);
    }
});
