

let currentPage = 1;
let totalPages = 1;
let search = '';
let category = '';
let isLoading = false;

document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('catalog-grid');
    if (!grid) {
        return;
    }

    currentPage = parseInt(document.getElementById('catalog-page').value);
    if (!currentPage) {
        currentPage = 1;
    }

    totalPages = parseInt(document.getElementById('catalog-total-pages').value);
    if (!totalPages) {
        totalPages = 1;
    }

    search = document.getElementById('catalog-search').value;
    category = document.getElementById('catalog-category').value;

    window.addEventListener('scroll', checkScroll);
});

function checkScroll() {
    if (isLoading || currentPage >= totalPages) {
        return;
    }

    const scrollPosition = window.innerHeight + window.scrollY;
    const pageHeight = document.documentElement.scrollHeight;

    if (scrollPosition >= pageHeight - 200) {
        loadMoreProducts();
    }
}

async function loadMoreProducts() {
    isLoading = true;
    setSpinnerVisible('catalog-spinner', true);

    const nextPage = currentPage + 1;
    let url = '/products/load?page=' + nextPage;

    if (search) {
        url = url + '&search=' + encodeURIComponent(search);
    }
    if (category) {
        url = url + '&category=' + encodeURIComponent(category);
    }

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Error del servidor');
        }

        const html = await response.text();
        if (html.trim() === '') {
            currentPage = totalPages;
            return;
        }

        const grid = document.getElementById('catalog-grid');
        grid.innerHTML += html;
        currentPage = nextPage;
    } catch (error) {
        showErrorModal('Error al cargar productos', 'No se pudieron cargar más productos. Cierra este mensaje y vuelve a desplazarte para intentarlo de nuevo.');
    } finally {
        isLoading = false;
        setSpinnerVisible('catalog-spinner', false);
    }
}
