// AJAX product deletion and AJAX review CRUD.

const REVIEW_PARTS_HIDDEN_WHILE_EDITING = '.review-content, .review-actions';

document.addEventListener('DOMContentLoaded', function () {
    const reviewsList = document.getElementById('reviews-list');
    if (!reviewsList) {
        return;
    }

    updateEmptyReviewsMessage();
    document.getElementById('delete-product-button').addEventListener('click', confirmDeleteProduct);
    reviewsList.addEventListener('click', handleReviewListClick);
    document.addEventListener('submit', handleReviewFormSubmit);
    document.addEventListener('input', handleReviewFormInput);
});

function getReviewsUrl() {
    const reviewsList = document.getElementById('reviews-list');
    return '/product/' + reviewsList.dataset.productId + '/reviews';
}

function updateEmptyReviewsMessage() {
    const reviews = document.querySelectorAll('#reviews-list .review-item');
    const message = document.getElementById('no-reviews-message');
    if (reviews.length > 0) {
        message.classList.add('d-none');
    } else {
        message.classList.remove('d-none');
    }
}

function confirmDeleteProduct(event) {
    const button = event.currentTarget;
    const message = '¿Seguro que quieres borrar "' + button.dataset.productName + '" y todas sus reseñas?';
    showConfirmModal('Borrar producto', message, function () {
        deleteProduct(button);
    }, 'Borrar');
}

async function deleteProduct(button) {
    setButtonLoading(button, true, 'Borrando...');
    try {
        const response = await sendRequest('/product/' + button.dataset.productId, 'DELETE');
        if (response.ok) {
            window.location.href = '/';
            return;
        }
        showServerError(null, response.status, response.result);
    } catch (error) {
        showErrorModalWhenFree('Error de conexión', 'No se ha podido contactar con el servidor. Inténtalo de nuevo.');
    }
    setButtonLoading(button, false, 'Borrar');
}

function handleReviewListClick(event) {
    const button = event.target.closest('[data-action]');
    if (!button) {
        return;
    }

    const item = button.closest('.review-item');
    if (button.dataset.action === 'edit-review') {
        startEditingReview(item);
    } else if (button.dataset.action === 'cancel-edit') {
        stopEditingReview(item);
    } else if (button.dataset.action === 'delete-review') {
        confirmDeleteReview(item, button);
    }
}

function handleReviewFormSubmit(event) {
    const form = event.target.closest('.review-form');
    if (!form) {
        return;
    }
    event.preventDefault();

    const item = form.closest('.review-item');
    if (item) {
        submitEditedReview(form, item);
    } else {
        submitNewReview(form);
    }
}

function handleReviewFormInput(event) {
    const form = event.target.closest('.review-form');
    if (form && event.target.name) {
        clearFieldError(form, event.target.name);
    }
}

function submitNewReview(form) {
    submitFormAjax(form, {
        url: getReviewsUrl(),
        method: 'POST',
        onSuccess: function (result) {
            document.getElementById('reviews-list').insertAdjacentHTML('beforeend', result.html);
            form.reset();
            updateEmptyReviewsMessage();
        },
    });
}

function submitEditedReview(form, item) {
    submitFormAjax(form, {
        url: getReviewsUrl() + '/' + item.dataset.reviewId,
        method: 'PUT',
        onSuccess: function (result) {
            item.outerHTML = result.html;
        },
    });
}

function startEditingReview(item) {
    if (item.querySelector('.review-edit')) {
        return;
    }

    const template = document.getElementById('review-edit-template');
    const form = template.content.querySelector('form').cloneNode(true);
    makeIdsUnique(form, item.dataset.reviewId);
    fillReviewForm(form, item.dataset);
    form.querySelector('[data-action="cancel-edit"]').classList.remove('d-none');

    const editContainer = document.createElement('div');
    editContainer.className = 'card-body p-4 review-edit';
    editContainer.appendChild(form);

    const hiddenParts = item.querySelectorAll(REVIEW_PARTS_HIDDEN_WHILE_EDITING);
    for (const part of hiddenParts) {
        part.classList.add('d-none');
    }
    item.querySelector('article').appendChild(editContainer);
    form.elements.author.focus();
}

function stopEditingReview(item) {
    const editContainer = item.querySelector('.review-edit');
    if (editContainer) {
        editContainer.remove();
    }
    const hiddenParts = item.querySelectorAll(REVIEW_PARTS_HIDDEN_WHILE_EDITING);
    for (const part of hiddenParts) {
        part.classList.remove('d-none');
    }
}

function makeIdsUnique(root, suffix) {
    for (const element of root.querySelectorAll('[id]')) {
        element.id = element.id + '-' + suffix;
    }
    for (const label of root.querySelectorAll('label[for]')) {
        label.htmlFor = label.htmlFor + '-' + suffix;
    }
}

function fillReviewForm(form, review) {
    form.elements.author.value = review.author;
    form.elements.date.value = review.date;
    form.elements.comment.value = review.comment;

    const ratingInput = form.querySelector('input[name="rating"][value="' + review.rating + '"]');
    if (ratingInput) {
        ratingInput.checked = true;
    }
}

function confirmDeleteReview(item, button) {
    const message = '¿Seguro que quieres borrar la reseña de ' + item.dataset.author + '?';
    showConfirmModal('Borrar reseña', message, function () {
        deleteReview(item, button);
    }, 'Borrar');
}

async function deleteReview(item, button) {
    setButtonLoading(button, true, 'Borrando...');
    try {
        const url = getReviewsUrl() + '/' + item.dataset.reviewId;
        const response = await sendRequest(url, 'DELETE');
        if (response.ok) {
            item.remove();
            updateEmptyReviewsMessage();
            return;
        }
        showServerError(null, response.status, response.result);
    } catch (error) {
        showErrorModalWhenFree('Error de conexión', 'No se ha podido contactar con el servidor. Inténtalo de nuevo.');
    }
    setButtonLoading(button, false, 'Borrar');
}
