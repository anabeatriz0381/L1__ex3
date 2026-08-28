const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {
    res.render("pages/index", {
        "resultado": null,
        "valores": { "salario": "" },
        "erros": []
    });
});

router.post(
    "/reajuste",
    [
        body("salario")
            .notEmpty()
            .withMessage("O salário é obrigatório.")
            .isFloat({ gt: 0 })
            .withMessage("Digite um salário válido maior que zero.")
    ],
    (req, res) => {

        const erros = validationResult(req);

        if (!erros.isEmpty()) {
            return res.render("pages/index", {
                "resultado": null,
                "valores": { "salario": req.body.salario },
                "erros": erros.array()
            });
        }

        let salarioAtual = parseFloat(req.body.salario);
        let percentual = 0;

        if (salarioAtual <= 1400) {
            percentual = 15;
        } else if (salarioAtual <= 4500) {
            percentual = 10;
        } else if (salarioAtual <= 10000) {
            percentual = 7.5;
        } else {
            percentual = 5;
        }

        let valorAumento = salarioAtual * (percentual / 100);
        let novoSalario = salarioAtual + valorAumento;

        let objJson = {
            salarioAntes: salarioAtual.toFixed(2),
            percentual: percentual,
            valorAumento: valorAumento.toFixed(2),
            novoSalario: novoSalario.toFixed(2)
        };

        res.render("pages/index", {
            "resultado": objJson,
            "valores": { "salario": req.body.salario },
            "erros": []
        });
    }
);

module.exports = router;