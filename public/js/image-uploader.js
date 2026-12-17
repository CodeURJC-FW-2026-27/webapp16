// Image uploader module: prepares references for future drag-and-drop image behavior.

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
}

initializeImageUploader();
