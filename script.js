 document.addEventListener('DOMContentLoaded', function() {
            const passwordInput = document.getElementById('password-input');
            const toggleButton = document.getElementById('toggle-visibility');
            const strengthMeterFill = document.getElementById('strength-meter-fill');
            const strengthText = document.getElementById('strength-text');
            const criteriaList = document.getElementById('criteria-list');
            
            // Toggle password visibility
            toggleButton.addEventListener('click', function() {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    toggleButton.innerHTML = '<i class="fas fa-eye-slash"></i>';
                } else {
                    passwordInput.type = 'password';
                    toggleButton.innerHTML = '<i class="fas fa-eye"></i>';
                }
            });
            
            // Check password strength
            passwordInput.addEventListener('input', function() {
                const password = passwordInput.value;
                checkPasswordStrength(password);
            });
            
            function checkPasswordStrength(password) {
                // Reset criteria
                const criteria = criteriaList.querySelectorAll('li');
                criteria.forEach(item => {
                    const icon = item.querySelector('i');
                    icon.className = 'fas fa-times';
                    item.classList.remove('valid');
                });
                
                let strength = 0;
                let totalCriteria = 5;
                let passedCriteria = 0;
                
                // Check length
                if (password.length >= 8) {
                    document.getElementById('length').classList.add('valid');
                    document.getElementById('length').querySelector('i').className = 'fas fa-check';
                    strength += 20;
                    passedCriteria++;
                }
                
                // Check uppercase letters
                if (/[A-Z]/.test(password)) {
                    document.getElementById('uppercase').classList.add('valid');
                    document.getElementById('uppercase').querySelector('i').className = 'fas fa-check';
                    strength += 20;
                    passedCriteria++;
                }
                
                // Check lowercase letters
                if (/[a-z]/.test(password)) {
                    document.getElementById('lowercase').classList.add('valid');
                    document.getElementById('lowercase').querySelector('i').className = 'fas fa-check';
                    strength += 20;
                    passedCriteria++;
                }
                
                // Check numbers
                if (/[0-9]/.test(password)) {
                    document.getElementById('number').classList.add('valid');
                    document.getElementById('number').querySelector('i').className = 'fas fa-check';
                    strength += 20;
                    passedCriteria++;
                }
                
                // Check special characters
                if (/[^A-Za-z0-9]/.test(password)) {
                    document.getElementById('special').classList.add('valid');
                    document.getElementById('special').querySelector('i').className = 'fas fa-check';
                    strength += 20;
                    passedCriteria++;
                }
                
                // Adjust strength for very short passwords
                if (password.length > 0 && password.length < 4) {
                    strength = 10;
                }
                
                // Update strength meter
                strengthMeterFill.style.width = strength + '%';
                
                // Update strength text and color
                if (password.length === 0) {
                    strengthText.textContent = '';
                    strengthMeterFill.style.background = '#eee';
                } else if (strength < 40) {
                    strengthText.textContent = 'Weak';
                    strengthText.style.color = '#e74c3c';
                    strengthMeterFill.style.background = '#e74c3c';
                } else if (strength < 80) {
                    strengthText.textContent = 'Medium';
                    strengthText.style.color = '#f39c12';
                    strengthMeterFill.style.background = '#f39c12';
                } else {
                    strengthText.textContent = 'Strong';
                    strengthText.style.color = '#2ecc71';
                    strengthMeterFill.style.background = '#2ecc71';
                }
                
                // For very strong passwords (all criteria + long length)
                if (passedCriteria === totalCriteria && password.length >= 12) {
                    strengthText.textContent = 'Very Strong';
                    strengthText.style.color = '#27ae60';
                    strengthMeterFill.style.background = '#27ae60';
                }
            }
        });