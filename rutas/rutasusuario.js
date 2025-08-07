const express = require('express');
const router = express.Router();
const usuarioControlador = require('../controladores/usuariocontrolador');

// Rutas para usuarios
router.get('/', usuarioControlador.obtenerusuarios);
router.get('/:id', usuarioControlador.obtenerusuarioxid);
router.post('/', usuarioControlador.crearusuario);
router.put('/:id', usuarioControlador.actualizarusuario);
router.delete('/:id', usuarioControlador.eliminarusuario);
router.post('/login', usuarioControlador.login);

module.exports = router;