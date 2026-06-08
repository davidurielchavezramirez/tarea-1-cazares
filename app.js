const express = require('express');
const app = express();

const clientes = require('./clientes.json');

app.use(express.json());

app.get('/creditos', (req, res) => {

    const creditosActivos = clientes.filter(
        cliente => cliente.activo === true
    );

    res.json(creditosActivos);

});

app.get('/creditos/:importe', (req, res) => {

    const importe = Number(req.params.importe);

    const creditos = clientes.filter(
        cliente =>
            cliente.activo === true &&
            cliente.credito > importe
    );

    res.json(creditos);

});

app.get('/creditos-cliente/:id', (req, res) => {

    const id = req.params.id;

    const cliente = clientes.find(
        cliente => cliente.id === id
    );

    if (!cliente) {
        return res.status(404).json({
            mensaje: "Cliente no encontrado"
        });
    }

    res.json({
        id: cliente.id,
        nombre: cliente.nombre,
        credito: cliente.credito
    });

});

app.listen(3000, () => {
    console.log("Servidor ejecutándose en puerto 3000");
});