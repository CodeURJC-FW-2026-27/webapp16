import express from 'express';
import { addProduct, findProductByName, getProduct, getProducts, updateProduct } from './database.js';
import { upload } from './upload.js';
import { PRODUCT_GENDERS, PRODUCT_TYPES, PRODUCT_SIZES, validateProduct } from './product-validation.js';
import { buildImagePath, deleteImageFile } from './image-files.js';
import { getRatingOptions, getToday } from './review-validation.js';

const router = express.Router();

router.get('/api/products/check-name', async (req, res) => {
    const name = typeof req.query.name === 'string' ? req.query.name.trim() : '';
    const excludedId = typeof req.query.excludedId === 'string' ? req.query.excludedId : '';
    if (!name || name.length > 80 || !/^[A-ZÁÉÍÓÚÜÑ]/.test(name)) {
        return res.status(400).json({ available: false, message: 'Introduce un nombre válido que comience con mayúscula y tenga como máximo 80 caracteres.' });
    }
    if (excludedId && !/^[a-f\d]{24}$/i.test(excludedId)) {
        return res.status(400).json({ available: false, message: 'El identificador del producto no es válido.' });
    }
    try {
        if (excludedId && !await getProduct(excludedId)) {
            return res.status(404).json({ available: false, message: 'El producto que intentas editar no existe.' });
        }
        const existingProduct = await findProductByName(name, excludedId);
        res.json({
            available: !existingProduct,
            message: existingProduct ? 'Ya existe un producto con ese nombre.' : '',
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ available: false, message: 'No se ha podido comprobar el nombre. Inténtalo de nuevo.' });
    }
});

function getProductFormData(product = {}) {
    const editing = Boolean(product._id);
    return {
        productForm: true,
        formTitle: editing ? 'Editar producto' : 'Crear producto',
        formAction: editing ? `/product/${product._id}/edit` : '/product/new',
        cancelLink: editing ? `/product/${product._id}` : '/',
        imageRequired: !editing,
        editing,
        product,
        genderOptions: PRODUCT_GENDERS.map(value => ({ value, selected: value === product.gender })),
        typeOptions: PRODUCT_TYPES.map(value => ({ value, selected: value === product.productType })),
        sizeOptions: PRODUCT_SIZES.map(value => ({ value, selected: (product.sizes || []).includes(value) })),
    };
}

function sendProductMessage(req, res, status, data) {
    if (req.accepts(['html', 'json']) === 'json') {
        return res.status(status).json({
            success: status < 400,
            message: data.message,
            errors: data.errors || [],
            redirectUrl: status < 400 ? data.link : null,
        });
    }
    return res.status(status).render('message', data);
}

function receiveProductImage(req, res, next) {
    upload.single('image')(req, res, error => {
        if (error) {
            return sendProductMessage(req, res, 400, {
                messageTitle: 'No se ha podido subir la imagen',
                message: error.code === 'LIMIT_FILE_SIZE'
                    ? 'La imagen no puede superar los 5 MB.'
                    : 'Selecciona un único archivo JPEG, PNG, WebP o GIF válido.',
                link: req.originalUrl,
                buttonText: 'Volver al formulario',
            });
        }
        next();
    });
}

router.get('/product/new', (req, res) => {
    res.render('form', getProductFormData());
});

async function cleanupUploadedFile(file) {
    if (file) {
        await deleteImageFile(buildImagePath(file.filename));
    }
}

async function saveProduct(req, res, next) {
    let saved = false;
    try {
        const editing = Boolean(req.params.id);
        const formLink = editing ? `/product/${req.params.id}/edit` : '/product/new';
        const existingProduct = editing ? await getProduct(req.params.id) : null;
        if (editing && !existingProduct) {
            await cleanupUploadedFile(req.file);
            return sendProductMessage(req, res, 404, {
                messageTitle: 'Producto no encontrado',
                message: 'El producto que intentas editar no existe.',
                link: '/',
            });
        }
        const body = req.body || {};
        // Only accept the fields used by the product form.
        const product = {
            product: typeof body.product === 'string' ? body.product.trim() : '',
            price: body.price,
            gender: body.gender,
            productType: body.productType,
            colour: typeof body.colour === 'string' ? body.colour.trim() : '',
            sizes: Array.isArray(body.sizes) ? body.sizes : typeof body.sizes === 'string' ? [body.sizes] : [],
            comment: typeof body.comment === 'string' ? body.comment.trim() : '',
            materials: typeof body.materials === 'string' ? body.materials.trim() : '',
        };
        const errors = await validateProduct(product, req.params.id);
        if (!req.file && !editing) {
            errors.push('Selecciona una imagen para el producto.');
        }
        if (errors.length > 0) {
            await cleanupUploadedFile(req.file);
            return sendProductMessage(req, res, 400, {
                messageTitle: editing ? 'No se ha podido editar el producto' : 'No se ha podido crear el producto',
                message: 'Corrige los siguientes datos en el formulario.',
                hasErrors: true,
                errors,
                link: formLink,
                buttonText: 'Volver al formulario',
            });
        }

        product.price = Number(product.price);
        const removeExistingImage = editing
            && !req.file
            && body.removeImage === 'true';
        product.image = req.file
            ? buildImagePath(req.file.filename)
            : editing && removeExistingImage
                ? null
                : existingProduct.image;
        let id;
        if (editing) {
            const updated = await updateProduct(req.params.id, product);
            if (!updated) {
                await cleanupUploadedFile(req.file);
                return sendProductMessage(req, res, 404, {
                    messageTitle: 'Producto no encontrado',
                    message: 'El producto ya no existe.',
                    link: '/',
                });
            }
            id = req.params.id;
        } else {
            product.reviews = [];
            id = await addProduct(product);
        }
        saved = true;
        if (editing && (req.file || removeExistingImage)) {
            await deleteImageFile(existingProduct.image);
        }
        return sendProductMessage(req, res, 200, {
            messageTitle: editing ? 'Producto actualizado' : 'Producto creado',
            message: editing ? 'Los cambios se han guardado correctamente.' : 'El producto se ha guardado correctamente.',
            link: `/product/${id}`,
            buttonText: 'Ver producto',
        });
    } catch (error) {
        if (!saved && req.file) {
            await cleanupUploadedFile(req.file);
        }
        if (req.accepts(['html', 'json']) === 'json') {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: 'No se ha podido guardar el producto. Inténtalo de nuevo.',
                errors: [],
            });
        }
        next(error);
    }
}

router.post('/product/new', receiveProductImage, saveProduct);

router.get('/product/:id/edit', async (req, res, next) => {
    try {
        const product = await getProduct(req.params.id);
        if (!product) {
            return res.status(404).render('message', {
                messageTitle: 'Producto no encontrado',
                message: 'El producto que intentas editar no existe.',
                link: '/',
            });
        }
        res.render('form', getProductFormData(product));
    } catch (error) {
        next(error);
    }
});

router.post('/product/:id/edit', receiveProductImage, saveProduct);

router.get('/product/:id', async (req, res, next) => {
    try {
        const product = await getProduct(req.params.id);
        if (!product) {
            return res.status(404).render('message', {
                messageTitle: 'Producto no encontrado',
                message: 'No se encontró el producto solicitado.',
                link: '/',
                buttonText: 'Volver al catálogo',
            });
        }
        const review = { author: '', date: '', rating: '', comment: '' };
        res.render('detail', {
            productDetail: true,
            product,
            today: getToday(),
            review,
            ratingOptions: getRatingOptions(review.rating),
            formTitle: 'Crear una reseña',
            submitText: 'Crear reseña',
            editForm: { formTitle: 'Editar reseña', submitText: 'Guardar cambios' },
        });
    } catch (error) {
        next(error);
    }
});

router.get('/products/load', async function (req, res) {
    try {
        const requestedPage = parseInt(req.query.page, 10);
        if (!requestedPage || requestedPage < 1) {
            return res.send('');
        }

        let search = '';
        if (typeof req.query.search === 'string') {
            search = req.query.search.trim();
        }

        let category = '';
        if (typeof req.query.category === 'string') {
            category = req.query.category;
        }

        const result = await getProducts({
            page: requestedPage,
            search: search,
            category: category
        });

        // Avoid returning duplicate products when the requested page exceeds totalPages.
        if (requestedPage > result.totalPages) {
            return res.send('');
        }

        const productsView = [];
        for (let i = 0; i < result.products.length; i++) {
            const product = result.products[i];
            productsView.push({
                _id: product._id,
                product: product.product,
                image: product.image,
                priceText: Number(product.price).toFixed(2)
            });
        }

        res.render('partials/product_cards', {
            products: productsView
        });
    } catch (error) {
        console.error('Error al cargar más productos:', error);
        res.status(500).send('Error al cargar productos');
    }
});

router.get('/', async (req, res, next) => {
    try {
        const requestedPage = Number(req.query.page);
        const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
        const category = typeof req.query.category === 'string' ? req.query.category : '';

        const { products, totalPages, page } = await getProducts({ page: requestedPage, search, category });
        const productsView = products.map((product) => ({
            ...product,
            priceText: Number(product.price).toFixed(2),
        }));
       

        res.render('index', {
            products: productsView,
            search,
            category,
            hasProducts: products.length > 0,
            currentPage: page,
            totalPages,
        });
    } catch (error) {
        next(error);
    }
});

export default router;
