const express = require('express');
const app = express();

app.use(express.json());
let alumnos = [
    { numcuenta: "20215615", nombre: "Daniela Reyes", semestre: "4" },
    { numcuenta: "20215644", nombre: "Daniela Trujillo", semestre: "4" },
    { numcuenta: "3", nombre: "Yanery Reyes", semestre: "10" }
];

app.get('/alumnos', (req, res) => {
    res.json(alumnos);
});

app.get('/alumnos/:numcuenta', (req, res) => {
    const id = req.params.numcuenta;
    const alumnoEncontrado = alumnos.find(a => a.numcuenta === id);
    
    if (alumnoEncontrado) {
        res.json(alumnoEncontrado);
    } else {
        res.send("Alumno no encontrado");
    }
});

app.post('/alumnos', (req, res) => {
    const nuevoAlumno = req.body;
    alumnos.push(nuevoAlumno);
    res.send("Alumno agregado con éxito");
});

app.put('/alumnos/:numcuenta', (req, res) => {
    const id = req.params.numcuenta;
    const datosNuevos = req.body;

    const indice = alumnos.findIndex(a => a.numcuenta === id);

    if (indice !== -1) {
        alumnos[indice] = { numcuenta: id, nombre: datosNuevos.nombre, semestre: datosNuevos.semestre };
        res.send("Alumno actualizado");
    } else {
        res.send("No se pudo actualizar porque no existe");
    }
});

app.delete('/alumnos/:numcuenta', (req, res) => {
    const id = req.params.numcuenta;
    alumnos = alumnos.filter(a => a.numcuenta !== id);
    
    res.send("Alumno eliminado");
});

app.listen(3002, () => {
    console.log("Servidor corriendo en http://localhost:3002");
});