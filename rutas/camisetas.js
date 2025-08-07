const express = require('express');
const router = express.Router();
const camisetaController = require('../controladores/camisetaControlador');
const { verificarToken } = require('../seguridad/auth'); 

router.get('/', camisetaController.getCamisetas);
router.get('/:id', verificarToken, camisetaController.getCamisetaById);
router.get('/', verificarToken, camisetaController.createCamiseta);
router.post('/:id', verificarToken, camisetaController.updateCamiseta);
router.put('/', verificarToken, camisetaController.updateCamisetaCalificacion);
router.delete('/:id', verificarToken, camisetaController.deleteCamiseta);

module.exports = router;