var express = require("express");
var router = express.Router();

var usuarioController = require("../controllers/usuarioController");

//Recebendo os dados do html e direcionando para a função cadastrar de usuarioController.js
router.post("/cadastrar", function (req, res) {
    usuarioController.cadastrar(req, res);
})

router.post("/autenticar", function (req, res) {
    usuarioController.autenticar(req, res);
});

router.get("/:id/:fkEmpresa", function (req, res) {
    usuarioController.buscar(req, res);
});

router.put("/excluir/:id/:fkEmpresa", function (req, res) {
    usuarioController.excluir(req, res);
});

router.put("/:id/:fkEmpresa", function (req, res) {
    usuarioController.atualizar(req, res);
});

router.put("/senha/:id/:fkEmpresa", function (req, res) {
    usuarioController.atualizarSenha(req, res);
});
router.put("/notificacao/:idUsuario/:fkEmpresa", function (req, res) {
    usuarioController.atualizarPreferencia(req, res);
});
module.exports = router;