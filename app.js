// app.js — cliente que consume la API REST de /alumnos
// Corre en el navegador o con: node app.js (usando fetch nativo en Node 18+)

const BASE = 'http://localhost:3002';

// ── GET todos ─────────────────────────────────────────────
async function getAlumnos() {
  const res = await fetch(`${BASE}/alumnos`);
  const data = await res.json();
  console.log('GET /alumnos →', data);
  return data;
}

// ── GET por numcuenta ──────────────────────────────────────
async function getAlumno(numcuenta) {
  const res = await fetch(`${BASE}/alumnos/${numcuenta}`);
  const data = await res.json();
  console.log(`GET /alumnos/${numcuenta} →`, data);
  return data;
}

// ── POST nuevo alumno ──────────────────────────────────────
async function crearAlumno(alumno) {
  const res = await fetch(`${BASE}/alumnos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(alumno),
  });
  const data = await res.json();
  console.log('POST /alumnos →', data);
  return data;
}

// ── PUT modificar alumno ───────────────────────────────────
async function modificarAlumno(numcuenta, datosNuevos) {
  const res = await fetch(`${BASE}/alumnos/${numcuenta}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosNuevos),
  });
  const data = await res.json();
  console.log(`PUT /alumnos/${numcuenta} →`, data);
  return data;
}

// ── DELETE eliminar alumno ─────────────────────────────────
async function eliminarAlumno(numcuenta) {
  const res = await fetch(`${BASE}/alumnos/${numcuenta}`, {
    method: 'DELETE',
  });
  const data = await res.json();
  console.log(`DELETE /alumnos/${numcuenta} →`, data);
  return data;
}

// ── Demo: ejecuta todas las operaciones en orden ───────────
(async () => {
  console.log('\n=== LISTA INICIAL ===');
  await getAlumnos();

  console.log('\n=== BUSCAR ALUMNO 3 ===');
  await getAlumno('3');

  console.log('\n=== AGREGAR ALUMNO ===');
  await crearAlumno({ numcuenta: '4', nombre: 'Nepomuceno', semestre: '3' });

  console.log('\n=== MODIFICAR ALUMNO 4 ===');
  await modificarAlumno('4', { numcuenta: '4', nombre: 'Nepomuceno Editado', semestre: '6' });

  console.log('\n ELIMINAR ALUMNO 3');
  await eliminarAlumno('3');

  console.log('\n=== LISTA FINAL ===');
  await getAlumnos();
})();