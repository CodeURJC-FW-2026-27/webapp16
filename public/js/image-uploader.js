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

function showImageError(message, dropZone, imageInput, imageFeedback) {
    dropZone.classList.add('is-invalid');
    imageInput.classList.add('is-invalid');
    imageFeedback.textContent = message;
    imageFeedback.classList.add('d-block');
    imageInput.setCustomValidity(message);
}

function clearImageError(dropZone, imageInput, imageFeedback) {
    dropZone.classList.remove('is-invalid');
    imageInput.classList.remove('is-invalid');
    imageFeedback.textContent = '';
    imageFeedback.classList.remove('d-block');
    imageInput.setCustomValidity('');
}

function manageSelectedFile(file, dropZone, imageInput, imageFeedback) {
    const errorMessage = validateImageFile(file);

    if (errorMessage) {
        imageInput.value = '';
        showImageError(errorMessage, dropZone, imageInput, imageFeedback);
        return;
    }

    clearImageError(dropZone, imageInput, imageFeedback);
}

function setInputFile(file, imageInput) {
    const transfer = new DataTransfer();
    transfer.items.add(file);
    imageInput.files = transfer.files;
}

function hasDraggedFiles(dataTransfer) {
    return dataTransfer && Array.from(dataTransfer.types).includes('Files');
}

function preventWindowFileOpen(event) {
    if (hasDraggedFiles(event.dataTransfer)) {
        event.preventDefault();
    }
}

function createDragHandlers(dropZone, imageInput, imageFeedback) {
    let dragEnterCount = 0;

    function handleDragEnter(event) {
        event.preventDefault();
        dragEnterCount += 1;
        dropZone.classList.add('is-dragover');
    }

    function handleDragOver(event) {
        event.preventDefault();
        dropZone.classList.add('is-dragover');
    }

    function handleDragLeave(event) {
        event.preventDefault();
        dragEnterCount = Math.max(0, dragEnterCount - 1);

        if (dragEnterCount === 0) {
            dropZone.classList.remove('is-dragover');
        }
    }

    function handleDrop(event) {
        event.preventDefault();
        dragEnterCount = 0;
        dropZone.classList.remove('is-dragover');

        const file = event.dataTransfer.files[0];
        if (!file) {
            return;
        }

        setInputFile(file, imageInput);
        manageSelectedFile(file, dropZone, imageInput, imageFeedback);
    }

    return {
        handleDragEnter,
        handleDragOver,
        handleDragLeave,
        handleDrop,
    };
}

function initializeImageUploader() {
    const dropZone = document.getElementById('image-drop-zone');

    if (!dropZone) {
        return;
    }

    const imageInput = document.getElementById('image');
    const imagePreview = document.getElementById('image-preview');
    const imagePreviewImg = document.getElementById('image-preview-img');
    const imagePreviewName = document.getElementById('image-preview-name');
    const imageRemoveButton = document.getElementById('image-remove-button');
    const imageFeedback = document.getElementById('image-feedback');
    const removeImageInput = document.getElementById('remove-image');

    if (!imageInput || !imageFeedback) {
        return;
    }

    const dragHandlers = createDragHandlers(dropZone, imageInput, imageFeedback);

    imageInput.addEventListener('change', () => {
        const file = imageInput.files[0];
        if (file) {
            manageSelectedFile(file, dropZone, imageInput, imageFeedback);
        }
    });

    dropZone.addEventListener('dragenter', dragHandlers.handleDragEnter);
    dropZone.addEventListener('dragover', dragHandlers.handleDragOver);
    dropZone.addEventListener('dragleave', dragHandlers.handleDragLeave);
    dropZone.addEventListener('drop', dragHandlers.handleDrop);

    dropZone.addEventListener('click', (event) => {
        if (event.target.closest('label, input, button')) {
            return;
        }

        imageInput.click();
    });

    dropZone.addEventListener('keydown', (event) => {
        if (event.target !== dropZone || !['Enter', ' '].includes(event.key)) {
            return;
        }

        event.preventDefault();
        imageInput.click();
    });

    imageInput.addEventListener('invalid', () => {
        if (imageInput.validity.customError) {
            return;
        }

        showImageError(
            'La imagen es obligatoria.',
            dropZone,
            imageInput,
            imageFeedback
        );
    });

    window.addEventListener('dragover', preventWindowFileOpen);
    window.addEventListener('drop', preventWindowFileOpen);
}

initializeImageUploader();
