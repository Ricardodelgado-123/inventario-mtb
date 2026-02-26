const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ error: 'Acceso denegado. Se requiere JWT.' });

    try {
        // Verifica si el gafete (token) es válido
        const verified = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
        req.user = verified;
        next(); // Lo deja pasar
    } catch (error) {
        res.status(400).json({ error: 'Token inválido.' });
    }
};
