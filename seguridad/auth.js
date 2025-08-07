// Middleware para verificar JWT
const jwt = require('jsonwebtoken');
require('dotenv').config(); // Cargar variables de entorno desde el archivo .env

function verificarToken(req, res, next) {

    const token = req.query.token || req.headers['authorization'] .split(' ')[1]; // Busca el token en la query o en el header Authorization
    console.log(token)

  try {
    const decoded = jwt.verify(token, SECRET);    // Verifica y decodifica el token
    req.usuarioId = decoded.id;                    // Guardamos el id del token en la request para usarlo después
    next();                                       // Token válido, continuar a la siguiente función
  } catch (err) {
    return res.status(403).json({ error: 'Token inválido o expirado' });
}
}module.exports = { verificarToken };
