// Keep these rules aligned with src/product-validation.js.
function getProductErrors(product) {
    const errors = {};
    const name = product.product.trim();

    if (name.length === 0) {
        errors.product = 'El nombre del producto es obligatorio.';
    } else if (name.length > 80) {
        errors.product = 'El nombre no puede superar los 80 caracteres.';
    } else if (!/^[A-ZÁÉÍÓÚÜÑ]/.test(name)) {
        errors.product = 'El nombre debe comenzar con una letra mayúscula.';
    }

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

const productForm = document.getElementById('product-form');

if (productForm) {
    let validationStarted = false;

    productForm.addEventListener('submit', function (event) {
        validationStarted = true;
        const validFields = validateProductFields();
        const validHtml = productForm.checkValidity();
        productForm.classList.add('was-validated');

        if (!validFields || !validHtml) {
            event.preventDefault();
        }
    });

    productForm.addEventListener('input', function () {
        if (validationStarted) validateProductFields();
    });
    productForm.addEventListener('change', function () {
        if (validationStarted) validateProductFields();
    });
}
