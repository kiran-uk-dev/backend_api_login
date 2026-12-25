const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        const response = await axios.post('/api/auth/login', {
            email,
            password
        });

        console.log('Status:', response.status);
        alert(response.data.message);
    } catch (error) {
        if (error.response) {
            console.log('Status:', error.response.status);
            alert(error.response.data.message);
        } else {
            alert('Unable to connect to the server');
        }
    }
});