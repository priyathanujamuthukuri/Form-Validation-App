 document.getElementById('myForm').addEventListener('submit', function(event) {
            event.preventDefault();
            let valid = true;

            const username = document.getElementById('username');
            const email = document.getElementById('email');
            const password = document.getElementById('password');

            document.getElementById('usernameError').textContent = '';
            document.getElementById('emailError').textContent = '';
            document.getElementById('passwordError').textContent = '';

            if (username.value.trim() === '') {
                document.getElementById('usernameError').textContent = 'Username is required.';
                valid = false;
            }

            if (email.value.trim() === '') {
                document.getElementById('emailError').textContent = 'Email is required.';
                valid = false;
            } else if (!/\S+@\S+\.\S+/.test(email.value)) {
                document.getElementById('emailError').textContent = 'Email is invalid.';
                valid = false;
            }

            if (password.value.trim() === '') {
                document.getElementById('passwordError').textContent = 'Password is required.';
                valid = false;
            } else if (password.value.length < 6) {
                document.getElementById('passwordError').textContent = 'Password must be at least 6 characters.';
                valid = false;
            }

            if (valid) {
                alert('Form submitted successfully!');
            }
        });