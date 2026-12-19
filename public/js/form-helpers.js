// Shared helpers for Bootstrap validation and AJAX forms.

function findFeedbackElement(form, fieldName) {
    return form.querySelector('[data-feedback-for="' + fieldName + '"]');
}

function collectFieldErrors(form) {
    for (const control of form.querySelectorAll('[data-reject-blank]')) {
        let blank = true;
        for (let i = 0; i < control.value.length; i++) {
            if (control.value[i] !== ' ' && control.value[i] !== '\t' && control.value[i] !== '\n' && control.value[i] !== '\r') {
                blank = false;
            }
        }
        if (blank) {
            control.setCustomValidity('blank');
        } else {
            control.setCustomValidity('');
        }
    }

    const errors = {};
    for (const control of form.elements) {
        if (!control.name) {
            continue;
        }
        if (!control.checkValidity()) {
            const feedback = findFeedbackElement(form, control.name);
            let message = control.validationMessage;

            if (control.validity.valueMissing && feedback && feedback.dataset.errorRequired) {
                message = feedback.dataset.errorRequired;
            } else if (control.validity.tooShort && feedback && feedback.dataset.errorTooShort) {
                message = feedback.dataset.errorTooShort;
            } else if (control.validity.tooLong && feedback && feedback.dataset.errorTooLong) {
                message = feedback.dataset.errorTooLong;
            } else if (control.validity.rangeUnderflow && feedback && feedback.dataset.errorRangeUnderflow) {
                message = feedback.dataset.errorRangeUnderflow;
            } else if (control.validity.rangeOverflow && feedback && feedback.dataset.errorRangeOverflow) {
                message = feedback.dataset.errorRangeOverflow;
            } else if (control.validity.patternMismatch && feedback && feedback.dataset.errorPattern) {
                message = feedback.dataset.errorPattern;
            } else if (control.validity.badInput && feedback && feedback.dataset.errorBadInput) {
                message = feedback.dataset.errorBadInput;
            } else if (control.validity.customError && feedback && feedback.dataset.errorCustom) {
                message = feedback.dataset.errorCustom;
            }
            errors[control.name] = message;
        }
    }
    return errors;
}

function showFieldError(form, fieldName, message) {
    const controls = form.querySelectorAll('[name="' + fieldName + '"]');
    for (const control of controls) {
        control.classList.add('is-invalid');
    }
    const feedback = findFeedbackElement(form, fieldName);
    if (feedback) {
        feedback.textContent = message;
        feedback.classList.add('d-block');
    }
}

function clearFieldError(form, fieldName) {
    const controls = form.querySelectorAll('[name="' + fieldName + '"]');
    for (const control of controls) {
        control.classList.remove('is-invalid');
    }
    const feedback = findFeedbackElement(form, fieldName);
    if (feedback) {
        feedback.textContent = '';
        feedback.classList.remove('d-block');
    }
}

function clearFormErrors(form) {
    for (const control of form.querySelectorAll('.is-invalid')) {
        control.classList.remove('is-invalid');
    }
    for (const feedback of form.querySelectorAll('[data-feedback-for]')) {
        feedback.textContent = '';
        feedback.classList.remove('d-block');
    }
}

function showFieldErrors(form, errors) {
    if (errors.author) showFieldError(form, 'author', errors.author);
    if (errors.date) showFieldError(form, 'date', errors.date);
    if (errors.rating) showFieldError(form, 'rating', errors.rating);
    if (errors.comment) showFieldError(form, 'comment', errors.comment);
}

function showServerError(form, status, result) {
    if (status === 400 && result.errors) {
        if (form) {
            showFieldErrors(form, result.errors);
        }
        const messages = [];
        if (result.errors.author) messages.push(result.errors.author);
        if (result.errors.date) messages.push(result.errors.date);
        if (result.errors.rating) messages.push(result.errors.rating);
        if (result.errors.comment) messages.push(result.errors.comment);
        showErrorModalWhenFree('No se han podido guardar los datos', messages);
        return;
    }
    showErrorModalWhenFree('Ha ocurrido un error', result.message || 'El servidor no ha podido completar la operación.');
}

function showErrorModalWhenFree(title, messages) {
    const modalElement = document.getElementById('app-modal');
    if (modalElement && modalElement.style.display === 'block') {
        modalElement.addEventListener('hidden.bs.modal', function () {
            showErrorModal(title, messages);
        }, { once: true });
        return;
    }
    showErrorModal(title, messages);
}

async function sendRequest(url, method, body) {
    const response = await fetch(url, {
        method: method,
        headers: { Accept: 'application/json' },
        body: body,
    });

    let result = {};
    try {
        result = await response.json();
    } catch (error) {
        result = {};
    }
    return { ok: response.ok, status: response.status, result: result };
}

async function submitFormAjax(form, options) {
    clearFormErrors(form);
    const clientErrors = collectFieldErrors(form);

    let hasClientErrors = false;
    if (clientErrors.author || clientErrors.date || clientErrors.rating || clientErrors.comment) {
        hasClientErrors = true;
    }
    if (hasClientErrors) {
        showFieldErrors(form, clientErrors);
        form.querySelector('.is-invalid').focus();
        return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const submitLabel = submitButton.textContent;
    const body = new URLSearchParams(new FormData(form));

    setButtonLoading(submitButton, true);
    try {
        const response = await sendRequest(options.url, options.method, body);
        if (response.ok) {
            options.onSuccess(response.result);
        } else {
            showServerError(form, response.status, response.result);
        }
    } catch (error) {
        showErrorModalWhenFree('Error de conexión', 'No se ha podido contactar con el servidor. Inténtalo de nuevo.');
    } finally {
        setButtonLoading(submitButton, false, submitLabel);
    }
}
