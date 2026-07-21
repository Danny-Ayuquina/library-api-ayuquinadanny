function calculateFine(daysLate) {
    return daysLate * 0.50;
}

function isValidBookCode(code) {
    const regex = /^[A-Z]{3}\d{3}$/;
    return regex.test(code);
}

module.exports = {
    calculateFine,
    isValidBookCode
};