// Image uploader module: handles image selection and client-side validation.

// Keep these values aligned with the multer configuration in src/upload.js.
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function validateImageFile(file) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        return 'Formato no válido. Usa una imagen JPG, PNG, WEBP o GIF.';
    }

    if (file.size > MAX_IMAGE_SIZE) {
        return 'La imagen supera el tamaño máximo de 5 MB.';
    }

    return '';
}

function showImageError(message, state) {
    state.dropZone.classList.add('is-invalid');
    state.imageInput.classList.add('is-invalid');
    state.imageFeedback.textContent = message;
    state.imageFeedback.classList.add('d-block');
    state.imageInput.setCustomValidity(message);
}

function clearImageError(state) {
    state.dropZone.classList.remove('is-invalid');
    state.imageInput.classList.remove('is-invalid');
    state.imageFeedback.textContent = '';
    state.imageFeedback.classList.remove('d-block');
    state.imageInput.setCustomValidity('');
}

function showImagePreview(url, name, state) {
    state.imagePreviewImg.src = url;
    state.imagePreviewName.textContent = name;
    state.imagePreview.classList.remove('d-none');
    state.dropZonePrompt.classList.add('d-none');
    state.dropZone.classList.add('has-image');
}

function hideImagePreview(state) {
    state.imagePreview.classList.add('d-none');
    state.imagePreviewImg.src = '';
    state.imagePreviewName.textContent = '';
    state.dropZonePrompt.classList.remove('d-none');
    state.dropZone.classList.remove('has-image');
}

function revokeTemporaryUrl(state) {
    if (state.objectUrl) {
        URL.revokeObjectURL(state.objectUrl);
        state.objectUrl = null;
    }
}

function showExistingImage(state) {
    showImagePreview(
        state.existingImage,
        'Imagen actual',
        state
    );
}

function resetImagePreviewToBase(state) {
    if (state.existingImage && !state.existingImageRemoved) {
        showExistingImage(state);
        return;
    }

    hideImagePreview(state);
}

function manageSelectedFile(file, state) {
    const errorMessage = validateImageFile(file);

    if (errorMessage) {
        state.imageInput.value = '';
        showImageError(errorMessage, state);
        revokeTemporaryUrl(state);
        resetImagePreviewToBase(state);
        return;
    }

    revokeTemporaryUrl(state);
    state.objectUrl = URL.createObjectURL(file);
    showImagePreview(state.objectUrl, file.name, state);
    state.removeImageInput.value = 'false';
    clearImageError(state);
}

function setInputFile(file, state) {
    const transfer = new DataTransfer();
    transfer.items.add(file);
    state.imageInput.files = transfer.files;
}

function hasDraggedFiles(dataTransfer) {
    return dataTransfer && Array.from(dataTransfer.types).includes('Files');
}

function preventWindowFileOpen(event) {
    if (hasDraggedFiles(event.dataTransfer)) {
        event.preventDefault();
    }
}

function createDragHandlers(state) {
    let dragEnterCount = 0;

    function handleDragEnter(event) {
        event.preventDefault();
        dragEnterCount += 1;
        state.dropZone.classList.add('is-dragover');
    }

    function handleDragOver(event) {
        event.preventDefault();
        state.dropZone.classList.add('is-dragover');
    }

    function handleDragLeave(event) {
        event.preventDefault();
        dragEnterCount = Math.max(0, dragEnterCount - 1);

        if (dragEnterCount === 0) {
            state.dropZone.classList.remove('is-dragover');
        }
    }

    function handleDrop(event) {
        event.preventDefault();
        dragEnterCount = 0;
        state.dropZone.classList.remove('is-dragover');

        const file = event.dataTransfer.files[0];
        if (!file) {
            return;
        }

        setInputFile(file, state);
        manageSelectedFile(file, state);
    }

    return {
        handleDragEnter,
        handleDragOver,
        handleDragLeave,
        handleDrop,
    };
}

function removeSelectedImage(state) {
    state.imageInput.value = '';
    revokeTemporaryUrl(state);
    hideImagePreview(state);
    clearImageError(state);

    if (state.existingImage) {
        state.removeImageInput.value = 'true';
        state.existingImageRemoved = true;
    } else {
        state.removeImageInput.value = 'false';
    }

    state.dropZone.focus();
}

function initializeImageUploader() {
    const dropZone = document.getElementById('image-drop-zone');

    if (!dropZone) {
        return;
    }

    const state = {
        dropZone,
        dropZonePrompt: document.getElementById('image-drop-zone-prompt'),
        imageInput: document.getElementById('image'),
        imagePreview: document.getElementById('image-preview'),
        imagePreviewImg: document.getElementById('image-preview-img'),
        imagePreviewName: document.getElementById('image-preview-name'),
        imageRemoveButton: document.getElementById('image-remove-button'),
        imageFeedback: document.getElementById('image-feedback'),
        removeImageInput: document.getElementById('remove-image'),
        objectUrl: null,
        existingImage: dropZone.dataset.existingImage || '',
        existingImageRemoved: false,
    };

    if (!state.dropZonePrompt || !state.imageInput || !state.imageFeedback ||
        !state.imagePreview || !state.imagePreviewImg ||
        !state.imagePreviewName || !state.imageRemoveButton ||
        !state.removeImageInput) {
        return;
    }

    const dragHandlers = createDragHandlers(state);

    state.imageInput.addEventListener('change', () => {
        const file = state.imageInput.files[0];
        if (file) {
            manageSelectedFile(file, state);
        }
    });

    state.dropZone.addEventListener('dragenter', dragHandlers.handleDragEnter);
    state.dropZone.addEventListener('dragover', dragHandlers.handleDragOver);
    state.dropZone.addEventListener('dragleave', dragHandlers.handleDragLeave);
    state.dropZone.addEventListener('drop', dragHandlers.handleDrop);

    state.dropZone.addEventListener('click', (event) => {
        if (event.target.closest('label, input, button')) {
            return;
        }

        state.imageInput.click();
    });

    state.dropZone.addEventListener('keydown', (event) => {
        if (event.target !== state.dropZone ||
            !['Enter', ' '].includes(event.key)) {
            return;
        }

        event.preventDefault();
        state.imageInput.click();
    });

    state.imageInput.addEventListener('invalid', (event) => {
        event.preventDefault();

        if (state.imageInput.validity.customError) {
            return;
        }

        showImageError('La imagen es obligatoria.', state);

        const form = state.imageInput.form;
        if (form && form.querySelector(':invalid') === state.imageInput) {
            state.dropZone.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
            state.dropZone.focus({ preventScroll: true });
        }
    });

    state.imageRemoveButton.addEventListener('click', () => {
        removeSelectedImage(state);
    });

    resetImagePreviewToBase(state);

    window.addEventListener('dragover', preventWindowFileOpen);
    window.addEventListener('drop', preventWindowFileOpen);
}

initializeImageUploader();
