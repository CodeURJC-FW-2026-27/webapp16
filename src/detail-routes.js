// JSON routes for product deletion and review CRUD.
import express from 'express';
import { addReview, deleteProduct, deleteReview, getProduct, updateReview } from './database.js';
import { deleteImageFile } from './image-files.js';
import { getReviewFromBody, validateReview } from './review-validation.js';

const router = express.Router();

function readValidReview(req, res) {
    const reviewInput = getReviewFromBody(req.body);
    const errors = validateReview(reviewInput);
    let errorCount = 0;
    for (const field in errors) {
        errorCount++;
    }
    if (errorCount > 0) {
        res.status(400).json({ errors: errors });
        return null;
    }

    const cleanReview = {
        author: reviewInput.author,
        date: reviewInput.date,
        rating: Number(reviewInput.rating),
        comment: reviewInput.comment,
    };
    return cleanReview;
}

function renderReviewCard(res, review, callback) {
    res.render('partials/review_card', review, callback);
}

router.delete('/product/:id', async (req, res, next) => {
    try {
        const product = await getProduct(req.params.id);
        const deleted = product && await deleteProduct(req.params.id);
        if (!deleted) {
            res.status(404).json({ message: 'El producto que intentas borrar no existe.' });
            return;
        }
        await deleteImageFile(product.image);
        res.json({ deleted: true });
    } catch (error) {
        next(error);
    }
});

router.post('/product/:id/reviews', async (req, res, next) => {
    try {
        const review = readValidReview(req, res);
        if (review === null) {
            return;
        }

        const savedReview = await addReview(req.params.id, review);
        if (savedReview === null) {
            res.status(404).json({ message: 'No se encontró el producto solicitado.' });
            return;
        }
        res.status(201);
        renderReviewCard(res, savedReview, function (error, html) {
            if (error) {
                next(error);
                return;
            }
            res.json({ html: html });
        });
    } catch (error) {
        next(error);
    }
});

router.put('/product/:id/reviews/:reviewId', async (req, res, next) => {
    try {
        const review = readValidReview(req, res);
        if (review === null) {
            return;
        }

        const updated = await updateReview(req.params.id, req.params.reviewId, review);
        if (!updated) {
            res.status(404).json({ message: 'No se encontró el producto o la reseña solicitada.' });
            return;
        }

        const updatedReview = {
            _id: req.params.reviewId,
            author: review.author,
            date: review.date,
            rating: review.rating,
            comment: review.comment,
        };
        renderReviewCard(res, updatedReview, function (error, html) {
            if (error) {
                next(error);
                return;
            }
            res.json({ html: html });
        });
    } catch (error) {
        next(error);
    }
});

router.delete('/product/:id/reviews/:reviewId', async (req, res, next) => {
    try {
        const deleted = await deleteReview(req.params.id, req.params.reviewId);
        if (!deleted) {
            res.status(404).json({ message: 'No se encontró el producto o la reseña solicitada.' });
            return;
        }
        res.json({ deleted: true });
    } catch (error) {
        next(error);
    }
});

export default router;
