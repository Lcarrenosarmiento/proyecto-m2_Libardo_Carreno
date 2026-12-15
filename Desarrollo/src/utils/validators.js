function isValidId(id) {
    return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

function isValidText(value, maxLength = Infinity) {
    return typeof value === 'string' &&
        value.trim().length > 0 &&
        value.trim().length <= maxLength;
}

function isValidEmail(email) {
    if (!isValidText(email, 150)) {
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email.trim());
}

function isValidBoolean(value) {
    return typeof value === 'boolean';
}

module.exports = {
    isValidId,
    isValidText,
    isValidEmail,
    isValidBoolean
};