async function formvalidate(event) {
    event.preventDefault();

    const formdata = {
        firstname: document.getElementById('firstname').value.trim(),
        lastname: document.getElementById('lastname').value.trim(),
        emailid: document.getElementById('emailid').value.trim(),
        password: document.getElementById('password').value
    };
    const message = document.getElementById('message');

    try {
        const response = await fetch('http://localhost:3000/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formdata)
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = data.message;
            message.style.color = 'green';
            document.regfrm.reset();
        } else {
            message.textContent = data.error || 'Registration failed';
            message.style.color = 'red';
        }
    } catch (err) {
        console.error('Request failed:', err);
        message.textContent = 'Could not reach the server';
        message.style.color = 'red';
    }
}

document.regfrm.addEventListener('submit', formvalidate);
