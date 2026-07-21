const express = require('express');
const { calculateFine, isValidBookCode } = require('./book');

const app = express();
app.use(express.json());

// Endpoint 1
app.get('/', (_req, res) => {
    res.json({
        "mensaje": "Biblioteca Digital ESPE",
        "estudiante": "Danny Mateo Ayuquina Navas",
        "nrc": "30730",
        "correo": "dmayuquina@espe.edu.ec"
    });
});

// Endpoint 2
app.get('/book/:code', (req, res) => {
    const code = req.params.code;
    
    if (!isValidBookCode(code)) {
        return res.status(400).send();
    }
    
    res.json({
        "code": code,
        "title": `Libro ${code}`,
        "available": true
    });
});

// Endpoint 3
app.get('/fine', (req, res) => {
    const daysLate = parseInt(req.query.daysLate, 10);
    
    if (isNaN(daysLate) || daysLate < 0) {
        return res.status(400).send();
    }
    
    const fine = calculateFine(daysLate);
    
    res.json({
        "daysLate": daysLate,
        "fine": fine
    });
});

module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}
