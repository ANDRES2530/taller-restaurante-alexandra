let jwt = require('jsonwebtoken');

let verificarToken = (req, res, next) => {
  let authHeader = req.headers['authorization'];
  
  // Validar formato "Bearer <token>"
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.json({ mensaje: 'Acceso denegado. Token no proporcionado.' });
  }

  let token = authHeader.split(' ')[1];

  try {
    let decodificado = jwt.verify(token, process.env.TOKEN_SECRET);
    req.usuario = decodificado; // Guarda id y correo del usuario autenticado
    next();
  } catch (error) {
    return res.json({ mensaje: 'Token inválido o expirado.' });
  }
};

module.exports = verificarToken;
