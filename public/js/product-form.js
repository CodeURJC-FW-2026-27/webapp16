function getProductNameError(value) {
    const name = value.trim();
    if (name.length === 0) {
        return 'El nombre del producto es obligatorio.';
    } else if (name.length > 80) {
        return 'El nombre no puede superar los 80 caracteres.';
    } else if (!/^[A-ZÁÉÍÓÚÜÑ]/.test(name)) {
        return 'El nombre debe comenzar con una letra mayúscula.';
    }
    return '';
}

// Keep these rules aligned with src/product-validation.js.
function getProductErrors(product) {
    const errors = {};
    const nameError = getProductNameError(product.product);
    if (nameError) errors.product = nameError;

    if (!/^\d+(\.\d{1,2})?$/.test(product.price)
        || !Number.isFinite(Number(product.price))
        || Number(product.price) < 0 || Number(product.price) > 100000) {
        errors.price = 'Introduce un precio entre 0 y 100000, con un máximo de dos decimales.';
    }

    if (!['Hombre', 'Mujer', 'Unisex'].includes(product.gender)) {
        errors.gender = 'Selecciona un género válido: Hombre, Mujer o Unisex.';
    }
    const productTypes = [
        'Pantalón', 'Camiseta', 'Chaqueta', 'Bañador', 'Calzado',
        'Sudadera', 'Gorro', 'Bufanda', 'Calcetines',
    ];
    if (!productTypes.includes(product.productType)) {
        errors.productType = 'Selecciona un tipo de producto válido.';
    }

    if (product.colour.trim().length === 0 || product.colour.trim().length > 80) {
        errors.colour = 'El color es obligatorio y no puede superar los 80 caracteres.';
    }

    const allowedSizes = ['XS', 'S', 'M', 'L', 'XL'];
    if (product.sizes.length === 0) {
        errors.sizes = 'Selecciona al menos una talla disponible.';
    }
    for (const size of product.sizes) {
        if (!allowedSizes.includes(size)) {
            errors.sizes = 'Selecciona tallas válidas: XS, S, M, L o XL.';
        }
    }

    const descriptionLength = product.comment.trim().length;
    if (descriptionLength < 10 || descriptionLength > 1000) {
        errors.comment = 'La descripción debe tener entre 10 y 1000 caracteres.';
    }
    if (product.materials.trim().length === 0 || product.materials.trim().length > 1000) {
        errors.materials = 'Los materiales son obligatorios y no pueden superar los 1000 caracteres.';
    }
    return errors;
}

function displayProductError(controlId, feedbackId, message) {
    const control = document.getElementById(controlId);
    const feedback = document.getElementById(feedbackId);
    if (message) {
        control.classList.add('is-invalid');
        feedback.textContent = message;
        feedback.classList.add('d-block');
    } else {
        control.classList.remove('is-invalid');
        feedback.classList.remove('d-block');
    }
}

function validateProductFields() {
    const sizes = [];
    const sizeControls = document.getElementsByName('sizes');
    for (const control of sizeControls) {
        if (control.checked) sizes.push(control.value);
    }
    const product = {
        product: document.getElementById('product-name').value,
        price: document.getElementById('price').value,
        gender: document.getElementById('product-gender').value,
        productType: document.getElementById('product-type').value,
        colour: document.getElementById('colour').value,
        sizes,
        comment: document.getElementById('comment').value,
        materials: document.getElementById('materials').value,
    };
    const errors = getProductErrors(product);
    if (!errors.product && nameCheck.name === product.product.trim() && nameCheck.error) {
        errors.product = nameCheck.error;
    }
    displayProductError('product-name', 'product-name-feedback', errors.product);
    displayProductError('price', 'price-feedback', errors.price);
    displayProductError('product-gender', 'product-gender-feedback', errors.gender);
    displayProductError('product-type', 'product-type-feedback', errors.productType);
    displayProductError('colour', 'colour-feedback', errors.colour);
    displayProductError('product-sizes', 'sizes-feedback', errors.sizes);
    displayProductError('comment', 'comment-feedback', errors.comment);
    displayProductError('materials', 'materials-feedback', errors.materials);
    for (const control of sizeControls) {
        if (errors.sizes) {
            control.classList.add('is-invalid');
        } else {
            control.classList.remove('is-invalid');
        }
    }

    return !errors.product && !errors.price && !errors.gender && !errors.productType
        && !errors.colour && !errors.sizes && !errors.comment && !errors.materials;
}

let nameRequestNumber = 0;
let nameCheck = { name: '', error: '' };

async function checkProductName() {
    const requestNumber = ++nameRequestNumber;
    const nameInput = document.getElementById('product-name');
    const name = nameInput.value.trim();
    const status = document.getElementById('product-name-status');
    nameCheck = { name, error: '' };
    const localError = getProductNameError(name);
    if (localError) {
        status.textContent = '';
        displayProductError('product-name', 'product-name-feedback', localError);
        return false;
    }

    status.textContent = 'Comprobando nombre…';
    displayProductError('product-name', 'product-name-feedback', '');
    const productId = document.getElementById('product-id').value;
    const url = '/api/products/check-name?name=' + encodeURIComponent(name)
        + '&excludedId=' + encodeURIComponent(productId);
    let message = '';
    try {
        const response = await fetch(url);
        const result = await response.json();
        if (!response.ok || result.available !== true) {
            message = result.message || 'No se ha podido comprobar el nombre. Inténtalo de nuevo.';
        }
    } catch (error) {
        message = 'No se ha podido comprobar el nombre. Comprueba la conexión e inténtalo de nuevo.';
    }

    // Ignore responses for names that the user has already changed.
    if (requestNumber !== nameRequestNumber || nameInput.value.trim() !== name) return false;
    nameCheck = { name, error: message };
    status.textContent = '';
    displayProductError('product-name', 'product-name-feedback', message);
    return message === '';
}

function showProductSaveError(messages) {
    showErrorModal('No se ha podido guardar el producto', messages);
}

async function submitProductForm(form) {
    try {
        // Do not set Content-Type: the browser adds the multipart boundary.
        const response = await fetch(form.action, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: new FormData(form),
        });
        const result = await response.json();
        if (!response.ok || result.success !== true) {
            let messages = result.message || 'No se ha podido guardar el producto.';
            if (Array.isArray(result.errors) && result.errors.length > 0) {
                messages = result.errors;
            }
            showProductSaveError(messages);
            return false;
        }
        if (typeof result.redirectUrl !== 'string' || !result.redirectUrl) {
            showProductSaveError('El servidor no ha indicado la página del producto guardado.');
            return false;
        }
        window.location.href = result.redirectUrl;
        return true;
    } catch (error) {
        showProductSaveError('No se ha podido completar el envío. Comprueba la conexión e inténtalo de nuevo.');
        return false;
    }
}

const productForm = document.getElementById('product-form');

if (productForm) {
    let validationStarted = false;
    let checkingSubmission = false;
    const saveButton = document.getElementById('product-save-button');
    const saveButtonText = saveButton.textContent;

    productForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        if (checkingSubmission) return;
        validationStarted = true;
        // A new submission retries the check after a temporary connection error.
        nameCheck = { name: '', error: '' };
        const validFields = validateProductFields();
        const validHtml = productForm.checkValidity();
        productForm.classList.add('was-validated');

        if (!validFields || !validHtml) return;

        checkingSubmission = true;
        setButtonLoading(saveButton, true, 'Guardando…');
        productForm.setAttribute('aria-busy', 'true');
        try {
            const available = await checkProductName();
            if (available && validateProductFields() && productForm.checkValidity()) {
                await submitProductForm(productForm);
            }
        } finally {
            checkingSubmission = false;
            setButtonLoading(saveButton, false, saveButtonText);
            productForm.setAttribute('aria-busy', 'false');
        }
    });

    productForm.addEventListener('input', function () {
        if (validationStarted) validateProductFields();
    });
    productForm.addEventListener('change', function () {
        if (validationStarted) validateProductFields();
    });

    const nameInput = document.getElementById('product-name');
    nameInput.addEventListener('input', checkProductName);
    nameInput.addEventListener('change', checkProductName);
}
