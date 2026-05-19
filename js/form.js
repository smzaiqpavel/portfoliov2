document.addEventListener('DOMContentLoaded', () => {

    // ---------- Budget Auto-Adjust (Quote Form) ----------
    const serviceSelect = document.getElementById('quote-service');
    const budgetSelect = document.getElementById('quote-budget');

    if (serviceSelect && budgetSelect) {
        const originalBudgetHTML = budgetSelect.innerHTML;

        serviceSelect.addEventListener('change', () => {
            const val = serviceSelect.value;

            if (val === 'maintenance') {
                budgetSelect.innerHTML = '<option value="$49/month — Maintenance Plan">$49/month — Maintenance Plan</option>';
                budgetSelect.disabled = true;
            } else {
                if (budgetSelect.disabled) {
                    budgetSelect.innerHTML = originalBudgetHTML;
                    budgetSelect.disabled = false;
                }
            }
        });
    }

    // ---------- Reusable Web3Forms Submit Handler ----------
    function handleWeb3FormSubmit(formId, submitBtnId, successMsgId, errorMsgId) {
        const form = document.getElementById(formId);
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById(submitBtnId);
            const successMsg = document.getElementById(successMsgId);
            const errorMsg = document.getElementById(errorMsgId);
            const originalText = submitBtn.innerHTML;

            // Update button state
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;

            // Hide previous messages
            successMsg.style.display = 'none';
            errorMsg.style.display = 'none';

            try {
                const formData = new FormData(form);

                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData,
                });

                const result = await response.json();

                if (result.success) {
                    // Success: reset form & show message
                    form.reset();
                    successMsg.style.display = 'block';

                    // Re-enable budget dropdown if it was disabled
                    if (budgetSelect && budgetSelect.disabled) {
                        budgetSelect.innerHTML = originalBudgetHTML;
                        budgetSelect.disabled = false;
                    }

                    // Auto-hide success message after 6 seconds
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                    }, 6000);
                } else {
                    // API returned an error
                    errorMsg.style.display = 'block';
                    console.error('Web3Forms Error:', result.message);
                }
            } catch (err) {
                // Network / fetch error
                errorMsg.style.display = 'block';
                console.error('Network Error:', err);
            }

            // Restore button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
    }

    // ---------- Initialize Both Forms ----------
    handleWeb3FormSubmit('audit-form', 'audit-submit-button', 'audit-success-message', 'audit-error-message');
    handleWeb3FormSubmit('quote-form', 'quote-submit-button', 'quote-success-message', 'quote-error-message');

});