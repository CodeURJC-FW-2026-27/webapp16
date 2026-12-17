// Shared UI helpers for Bootstrap modals and loading spinners

let appModal = null;
let pendingAction = null;

// Initialize the Bootstrap modal once the HTML document is loaded
document.addEventListener('DOMContentLoaded', function () {
    const modalElement = document.getElementById('app-modal');
    const confirmButton = document.getElementById('app-modal-confirm');

    if (modalElement) {
        appModal = new bootstrap.Modal(modalElement);

        // Clear any pending action if the user closes the modal without confirming
        modalElement.addEventListener('hidden.bs.modal', function () {
            pendingAction = null;
        });
    }

    if (confirmButton) {
        confirmButton.addEventListener('click', function () {
            const action = pendingAction;
            pendingAction = null;
            if (appModal) {
                appModal.hide();
            }
            if (action) {
                action();
            }
        });
    }
});

// Show an error modal with one message or an array of messages
function showErrorModal(title, messages) {
    if (!appModal) {
        return;
    }

    const titleElement = document.getElementById('app-modal-title');
    const bodyElement = document.getElementById('app-modal-body');
    const cancelButton = document.getElementById('app-modal-cancel');
    const confirmButton = document.getElementById('app-modal-confirm');
    const closeButton = document.getElementById('app-modal-close');

    if (!title) {
        title = 'Ha ocurrido un error';
    }

    titleElement.textContent = title;
    bodyElement.innerHTML = '';

    let messageList = messages;
    if (!Array.isArray(messages)) {
        messageList = [messages];
    }

    if (messageList.length === 1) {
        const paragraph = document.createElement('p');
        paragraph.className = 'mb-0';
        paragraph.textContent = messageList[0];
        bodyElement.appendChild(paragraph);
    } else {
        const list = document.createElement('ul');
        list.className = 'text-danger mb-0';
        for (let i = 0; i < messageList.length; i++) {
            const item = document.createElement('li');
            item.textContent = messageList[i];
            list.appendChild(item);
        }
        bodyElement.appendChild(list);
    }

    cancelButton.classList.add('d-none');
    confirmButton.classList.add('d-none');
    closeButton.classList.remove('d-none');
    pendingAction = null;

    appModal.show();
}

// Show a confirmation modal and run onConfirm only if the user confirms
function showConfirmModal(title, message, onConfirm, confirmText) {
    if (!appModal) {
        return;
    }

    const titleElement = document.getElementById('app-modal-title');
    const bodyElement = document.getElementById('app-modal-body');
    const cancelButton = document.getElementById('app-modal-cancel');
    const confirmButton = document.getElementById('app-modal-confirm');
    const closeButton = document.getElementById('app-modal-close');

    if (!title) {
        title = 'Confirmar acción';
    }
    if (!confirmText) {
        confirmText = 'Confirmar';
    }

    titleElement.textContent = title;
    bodyElement.innerHTML = '';

    const paragraph = document.createElement('p');
    paragraph.className = 'mb-0';
    paragraph.textContent = message;
    bodyElement.appendChild(paragraph);

    confirmButton.textContent = confirmText;
    cancelButton.classList.remove('d-none');
    confirmButton.classList.remove('d-none');
    closeButton.classList.add('d-none');
    pendingAction = onConfirm;

    appModal.show();
}

// Show or hide a spinner element using Bootstrap d-none class
function setSpinnerVisible(elementId, isVisible) {
    const spinnerElement = document.getElementById(elementId);
    if (!spinnerElement) {
        return;
    }

    if (isVisible) {
        spinnerElement.classList.remove('d-none');
    } else {
        spinnerElement.classList.add('d-none');
    }
}

// Disable a button and show a Bootstrap spinner while an AJAX request runs
function setButtonLoading(button, isLoading, text) {
    if (!button) {
        return;
    }

    if (isLoading) {
        if (!text) {
            text = 'Procesando...';
        }
        button.disabled = true;
        button.innerHTML = '';

        const spinner = document.createElement('span');
        spinner.className = 'spinner-border spinner-border-sm me-2';
        button.appendChild(spinner);

        const label = document.createElement('span');
        label.textContent = text;
        button.appendChild(label);
    } else {
        button.disabled = false;
        if (!text) {
            text = 'Guardar';
        }
        button.textContent = text;
    }
}