// Validation and form helpers for product reviews (secondary entity).

const MIN_REVIEW_DATE = '2018-01-01';
const MAX_REVIEW_DATE = '2030-12-31';
const MAX_AUTHOR_LENGTH = 50;
const MIN_COMMENT_LENGTH = 10;
const MAX_COMMENT_LENGTH = 200;

function isBlank(value) {
    if (typeof value !== 'string' || value.length === 0) {
        return true;
    }
    for (let i = 0; i < value.length; i++) {
        if (value[i] !== ' ' && value[i] !== '\t' && value[i] !== '\n' && value[i] !== '\r') {
            return false;
        }
    }
    return true;
}

function isDigit(character) {
    return character >= '0' && character <= '9';
}

function isValidDateFormat(date) {
    if (typeof date !== 'string' || date.length !== 10) {
        return false;
    }
    if (date[4] !== '-' || date[7] !== '-') {
        return false;
    }
    for (let i = 0; i < date.length; i++) {
        if (i !== 4 && i !== 7 && !isDigit(date[i])) {
            return false;
        }
    }
    return true;
}

function parseDigits(text) {
    let value = 0;
    for (let i = 0; i < text.length; i++) {
        value = value * 10 + (text[i] - '0');
    }
    return value;
}

function isRealDate(date) {
    if (!isValidDateFormat(date)) {
        return false;
    }
    const yearText = date[0] + date[1] + date[2] + date[3];
    const monthText = date[5] + date[6];
    const dayText = date[8] + date[9];
    const year = parseDigits(yearText);
    const month = parseDigits(monthText);
    const day = parseDigits(dayText);

    if (month < 1 || month > 12) {
        return false;
    }
    let daysInMonth = 31;
    if (month === 4 || month === 6 || month === 9 || month === 11) {
        daysInMonth = 30;
    } else if (month === 2) {
        let leapYear = false;
        if (year % 4 === 0 && year % 100 !== 0) {
            leapYear = true;
        }
        if (year % 400 === 0) {
            leapYear = true;
        }
        if (leapYear) {
            daysInMonth = 29;
        } else {
            daysInMonth = 28;
        }
    }
    return day >= 1 && day <= daysInMonth;
}

export function getToday() {
    const now = new Date();
    let month = String(now.getMonth() + 1);
    let day = String(now.getDate());
    if (month.length === 1) {
        month = '0' + month;
    }
    if (day.length === 1) {
        day = '0' + day;
    }
    return `${now.getFullYear()}-${month}-${day}`;
}

export function getRatingOptions(selectedRating = '') {
    const options = [];
    for (let value = 1; value <= 5; value++) {
        let selected = false;
        if (String(value) === String(selectedRating)) {
            selected = true;
        }
        options.push({
            value: value,
            required: value === 1,
            selected: selected,
        });
    }
    return options;
}

export function getReviewFromBody(body = {}) {
    const review = {
        author: '',
        date: '',
        rating: '',
        comment: '',
    };
    if (typeof body.author === 'string') {
        review.author = body.author;
    }
    if (typeof body.date === 'string') {
        review.date = body.date;
    }
    if (typeof body.rating === 'string') {
        review.rating = body.rating;
    }
    if (typeof body.comment === 'string') {
        review.comment = body.comment;
    }
    return review;
}

function validateAuthor(author) {
    if (typeof author !== 'string' || isBlank(author)) {
        return 'El usuario es obligatorio.';
    }
    if (author[0] === ' ' || author[author.length - 1] === ' '
        || author[0] === '\t' || author[author.length - 1] === '\t'
        || author[0] === '\n' || author[author.length - 1] === '\n'
        || author[0] === '\r' || author[author.length - 1] === '\r') {
        return 'El usuario no puede tener espacios al principio o al final.';
    }
    if (author.length > MAX_AUTHOR_LENGTH) {
        return `El usuario no puede superar los ${MAX_AUTHOR_LENGTH} caracteres.`;
    }
    return null;
}

function validateDate(date) {
    if (!isRealDate(date)) {
        return 'La fecha debe ser válida y tener el formato AAAA-MM-DD.';
    }
    if (date < MIN_REVIEW_DATE || date > MAX_REVIEW_DATE) {
        return 'La fecha debe estar entre el 1 de enero de 2018 y el 31 de diciembre de 2030.';
    }
    if (date > getToday()) {
        return 'La fecha no puede ser posterior a hoy';
    }
    return null;
}

function validateRating(rating) {
    if (typeof rating !== 'string' || rating.length !== 1) {
        return 'La puntuación debe ser un número entero entre 1 y 5.';
    }
    if (!isDigit(rating) || rating === '0') {
        return 'La puntuación debe ser un número entero entre 1 y 5.';
    }
    if (Number(rating) < 1 || Number(rating) > 5) {
        return 'La puntuación debe ser un número entero entre 1 y 5.';
    }
    return null;
}

function validateComment(comment) {
    if (typeof comment !== 'string' || isBlank(comment)) {
        return 'El comentario es obligatorio.';
    }
    if (comment.length < MIN_COMMENT_LENGTH || comment.length > MAX_COMMENT_LENGTH) {
        return `El comentario debe tener entre ${MIN_COMMENT_LENGTH} y ${MAX_COMMENT_LENGTH} caracteres.`;
    }
    return null;
}

// Returns an object that maps every invalid field to its error message ({} if valid).
export function validateReview(review) {
    const errors = {};

    const authorError = validateAuthor(review.author);
    if (authorError !== null) {
        errors.author = authorError;
    }

    const dateError = validateDate(review.date);
    if (dateError !== null) {
        errors.date = dateError;
    }

    const ratingError = validateRating(review.rating);
    if (ratingError !== null) {
        errors.rating = ratingError;
    }

    const commentError = validateComment(review.comment);
    if (commentError !== null) {
        errors.comment = commentError;
    }

    return errors;
}
