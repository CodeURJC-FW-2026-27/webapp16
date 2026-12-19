// Use Bootstrap feedback instead of the browser validation popups.
const productForm = document.getElementById('product-form');

if (productForm) {
    productForm.addEventListener('submit', function (event) {
        const valid = productForm.checkValidity();
        productForm.classList.add('was-validated');

        if (!valid) {
            event.preventDefault();
        }
    });
}
