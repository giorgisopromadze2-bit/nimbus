function handleContactSubmit(btn) {
    const form = btn.closest(".contact-form");

    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const messageInput = form.querySelector('textarea[name="message"]');

    [nameInput, emailInput, messageInput].forEach(function(input) {
        input.style.borderColor = '';
    });

    let valid = true;

    if (!nameInput.value.trim()) {
        nameInput.style.borderColor = 'rgba(239, 68, 68, 0.6)';
        valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailInput.style.borderColor = 'rgba(239, 68, 68, 0.6)';
        valid = false;
    }

    if (!messageInput.value.trim()) {
        messageInput.style.borderColor = 'rgba(239, 68, 68, 0.6)';
        valid = false;
    }

    if(!valid) {
        btn.classList.add('error');
        btn.textContent = 'Please fill required fields';
        setTimeout(function() {
            btn.classList.remove('error');
            btn.textContent = 'Send inquiry';
        }, 2500);
        return;
    }

    btn.disabled = true;
    btn.textContent = 'Sending...';

    setTimeout(function() {
        btn.disabled = false;
        btn.classList.add('success');
        btn.textContent = '✓ Message sent!';

        nameInput.value = '';
        emailInput.value = '';
        messageInput.value = '';

        const companyInput = form.querySelector('input[name="company"]');
        const budgetSelect = form.querySelector('select[name="budget"]');

        if (companyInput) companyInput.value = '';
        if (budgetSelect) budgetSelect.selectedIndex = 0;

        setTimeout(function() {
            btn.classList.remove('success');
            btn.textContent = 'Send inquiry';
        }, 3500);
    }, 1400);
}