// JavaScript Form Validation Project
// Author: Plasmid Web Development Intern

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get form and input elements
    const form = document.getElementById('registrationForm');
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const age = document.getElementById('age');
    const website = document.getElementById('website');
    const successMessage = document.getElementById('successMessage');

    // Array of all form inputs for easier iteration
    const formInputs = [fullName, email, phone, password, confirmPassword, age, website];

    // Add event listeners for real-time validation (onChange)
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            validateField(this);
        });
        
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });

    // Add submit event listener (onSubmit)
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        handleFormSubmission();
    });

    /**
     * Validates individual form fields based on their type
     * @param {HTMLElement} field - The input field to validate
     * @returns {boolean} - Returns true if field is valid, false otherwise
     */
    function validateField(field) {
        const fieldId = field.id;
        const fieldValue = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Clear previous validation states
        clearFieldValidation(field);

        // Skip validation for optional empty fields
        if (!field.hasAttribute('required') && fieldValue === '') {
            return true;
        }

        // Validate based on field type
        switch(fieldId) {
            case 'fullName':
                isValid = validateName(fieldValue);
                errorMessage = isValid ? '' : 'Name must be at least 5 characters long';
                break;

            case 'email':
                isValid = validateEmail(fieldValue);
                errorMessage = isValid ? '' : 'Please enter a valid email address with @ symbol';
                break;

            case 'phone':
                isValid = validatePhone(fieldValue);
                errorMessage = isValid ? '' : 'Phone must be 10 digits and cannot be 123456789';
                break;

            case 'password':
                isValid = validatePassword(fieldValue, fullName.value.trim());
                errorMessage = isValid ? '' : 'Password must be 8+ chars, not "password" or your name';
                break;

            case 'confirmPassword':
                isValid = validateConfirmPassword(fieldValue, password.value);
                errorMessage = isValid ? '' : 'Passwords do not match';
                break;

            case 'age':
                if (fieldValue !== '') {
                    isValid = validateAge(fieldValue);
                    errorMessage = isValid ? '' : 'Age must be between 18 and 100';
                }
                break;

            case 'website':
                if (fieldValue !== '') {
                    isValid = validateWebsite(fieldValue);
                    errorMessage = isValid ? '' : 'Please enter a valid URL (e.g., https://example.com)';
                }
                break;
        }

        // Apply validation styling and show error message
        applyFieldValidation(field, isValid, errorMessage);
        return isValid;
    }

    /**
     * Validates name field - must be at least 5 characters
     * @param {string} name - The name to validate
     * @returns {boolean} - True if valid, false otherwise
     */
    function validateName(name) {
        return name.length >= 5;
    }

    /**
     * Validates email field - must contain @ symbol and basic email format
     * @param {string} email - The email to validate
     * @returns {boolean} - True if valid, false otherwise
     */
    function validateEmail(email) {
        // Check if email contains @ symbol and has basic email structure
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return email.includes('@') && emailRegex.test(email);
    }

    /**
     * Validates phone number - must be 10 digits and not 123456789
     * @param {string} phone - The phone number to validate
     * @returns {boolean} - True if valid, false otherwise
     */
    function validatePhone(phone) {
        // Remove all non-digit characters
        const cleanPhone = phone.replace(/\D/g, '');
        
        // Check if it's exactly 10 digits and not the forbidden number
        return cleanPhone.length === 10 && cleanPhone !== '1234567890';
    }

    /**
     * Validates password - must be 8+ chars, not "password" or user's name
     * @param {string} password - The password to validate
     * @param {string} userName - The user's name to check against
     * @returns {boolean} - True if valid, false otherwise
     */
    function validatePassword(password, userName) {
        // Check minimum length
        if (password.length < 8) {
            return false;
        }
        
        // Check if password is "password" (case insensitive)
        if (password.toLowerCase() === 'password') {
            return false;
        }
        
        // Check if password is the user's name (case insensitive)
        if (userName && password.toLowerCase() === userName.toLowerCase()) {
            return false;
        }
        
        return true;
    }

    /**
     * Validates confirm password - must match the original password
     * @param {string} confirmPass - The confirmation password
     * @param {string} originalPass - The original password
     * @returns {boolean} - True if passwords match, false otherwise
     */
    function validateConfirmPassword(confirmPass, originalPass) {
        return confirmPass === originalPass && confirmPass !== '';
    }

    /**
     * Validates age - must be between 18 and 100
     * @param {string} age - The age to validate
     * @returns {boolean} - True if valid, false otherwise
     */
    function validateAge(age) {
        const ageNum = parseInt(age);
        return !isNaN(ageNum) && ageNum >= 18 && ageNum <= 100;
    }

    /**
     * Validates website URL - must be a valid URL format
     * @param {string} url - The URL to validate
     * @returns {boolean} - True if valid, false otherwise
     */
    function validateWebsite(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Clears validation styling from a field
     * @param {HTMLElement} field - The field to clear
     */
    function clearFieldValidation(field) {
        field.classList.remove('is-valid', 'is-invalid');
        const errorElement = document.getElementById(field.id.replace(/([A-Z])/g, '$1').toLowerCase() + 'Error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    /**
     * Applies validation styling and error message to a field
     * @param {HTMLElement} field - The field to style
     * @param {boolean} isValid - Whether the field is valid
     * @param {string} errorMessage - The error message to display
     */
    function applyFieldValidation(field, isValid, errorMessage) {
        const errorElement = document.getElementById(field.id + 'Error');
        
        if (isValid) {
            field.classList.add('is-valid');
            field.classList.remove('is-invalid');
            if (errorElement) {
                errorElement.textContent = '';
            }
        } else {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            if (errorElement) {
                errorElement.textContent = errorMessage;
            }
        }
    }

    /**
     * Validates all required fields in the form
     * @returns {boolean} - True if all fields are valid, false otherwise
     */
    function validateAllFields() {
        let allValid = true;
        
        // Validate all required fields
        const requiredFields = [fullName, email, phone, password, confirmPassword];
        
        for (let field of requiredFields) {
            if (!validateField(field)) {
                allValid = false;
            }
        }
        
        // Validate optional fields if they have values
        const optionalFields = [age, website];
        for (let field of optionalFields) {
            if (field.value.trim() !== '') {
                if (!validateField(field)) {
                    allValid = false;
                }
            }
        }
        
        return allValid;
    }

    /**
     * Handles form submission with validation
     */
    function handleFormSubmission() {
        const submitButton = form.querySelector('button[type="submit"]');
        
        // Add loading state to button
        submitButton.classList.add('btn-loading');
        submitButton.disabled = true;
        
        // Simulate processing time
        setTimeout(() => {
            // Validate all fields
            if (validateAllFields()) {
                // All fields are valid - show success message
                showSuccessMessage();
                resetForm();
            } else {
                // Some fields are invalid - scroll to first error
                scrollToFirstError();
            }
            
            // Remove loading state
            submitButton.classList.remove('btn-loading');
            submitButton.disabled = false;
        }, 1000);
    }

    /**
     * Shows success message and hides form
     */
    function showSuccessMessage() {
        form.style.display = 'none';
        successMessage.classList.add('show');
        
        // Auto-hide success message and show form again after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
            form.style.display = 'block';
        }, 5000);
    }

    /**
     * Resets the form to initial state
     */
    function resetForm() {
        form.reset();
        
        // Clear all validation classes and error messages
        formInputs.forEach(input => {
            clearFieldValidation(input);
        });
    }

    /**
     * Scrolls to the first field with an error
     */
    function scrollToFirstError() {
        const firstInvalidField = form.querySelector('.is-invalid');
        if (firstInvalidField) {
            firstInvalidField.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
            firstInvalidField.focus();
        }
    }

    // Additional feature: Real-time password strength indicator
    password.addEventListener('input', function() {
        updatePasswordStrength(this.value);
    });

    /**
     * Updates password strength indicator (bonus feature)
     * @param {string} password - The password to analyze
     */
    function updatePasswordStrength(password) {
        // This is a bonus feature for enhanced user experience
        let strength = 0;
        const checks = [
            password.length >= 8,
            /[a-z]/.test(password),
            /[A-Z]/.test(password),
            /[0-9]/.test(password),
            /[^A-Za-z0-9]/.test(password)
        ];
        
        strength = checks.filter(check => check).length;
        
        // You can add visual strength indicator here if needed
        // This demonstrates additional validation logic
    }

    // Console log for debugging (can be removed in production)
    console.log('Form validation script loaded successfully');
});