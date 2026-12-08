const express = require('express');
const router = express.Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

// Genera el siguiente ID a partir del mayor ID existente
let siguienteId = Math.max(0, ...partidas.map(p => p.id)) + 1;

// 1. POST /partidas -> registra una nueva partida
router.post('/', (req, res) => {
    const { jugador } = req.body || {};

    if (!jugador || typeof jugador !== 'string' || jugador.trim() === '') {
        return res.status(400).json({ mensaje: "El jugador es obligatorio" });
    }

    const nuevaPartida = {
        id: siguienteId++,
        jugador: jugador.trim(),
        numeroSecreto: Math.floor(Math.random() * 10) + 1, // entre 1 y 10
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    res.status(201).json(nuevaPartida);
});

// 2. GET /partidas -> devuelve todas las partidas
router.get('/', (req, res) => {
    res.json(partidas);
});

// 3. POST /partidas/:id/adivinar -> intenta adivinar el número secreto
router.post('/:id/adivinar', (req, res) => {
    const id = parseInt(req.params.id);
    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ mensaje: "La partida ya está finalizada" });
    }

    const { numero } = req.body || {};

    if (typeof numero !== 'number' || !Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ mensaje: "El número debe ser un entero entre 1 y 10" });
    }

    partida.intentos++;

    if (numero < partida.numeroSecreto) {
        return res.json({ mensaje: "El número secreto es mayor", intentos: partida.intentos });
    }

    if (numero > partida.numeroSecreto) {
        return res.json({ mensaje: "El número secreto es menor", intentos: partida.intentos });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    res.json({ mensaje: "¡Adivinaste el número!", partida });
});

module.exports = router;
