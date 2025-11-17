class Estudiante {
  constructor(nombre, curso, n1, n2, n3) {
    this.nombre = nombre;
    this.curso = curso;
    this.n1 = Number(n1);
    this.n2 = Number(n2);
    this.n3 = Number(n3);
  }

  getPromedio() {
    return (this.n1 + this.n2 + this.n3) / 3;
  }
}

let escuela = [];

function mostrar(seccion) {
  document.getElementById("crear").classList.add("d-none");
  document.getElementById("listar").classList.add("d-none");
  document.getElementById("buscar").classList.add("d-none");

  document.getElementById(seccion).classList.remove("d-none");
  document.getElementById("resultado").innerHTML = "";
}

function guardar() {
  let nombre = document.getElementById("nombre").value;
  let n1 = document.getElementById("n1").value;
  let n2 = document.getElementById("n2").value;
  let n3 = document.getElementById("n3").value;
  let curso = document.getElementById("curso").value;

  if (!nombre || !curso || !n1 || !n2 || !n3) {
    alert("Completa todos los campos");
    return;
  }

  let estudiante = new Estudiante(nombre, curso, n1, n2, n3);
  escuela.push(estudiante);

  alert("Estudiante guardado ");

  document.getElementById("nombre").value = "";
  document.getElementById("n1").value = "";
  document.getElementById("n2").value = "";
  document.getElementById("n3").value = "";
  document.getElementById("curso").value = "";
}

function mostrarTodos() {
  imprimirLista(escuela);
}

function listarCurso() {
  let curso = document.getElementById("cursoListar").value;
  let filtrados = escuela.filter(e => e.curso == curso);
  imprimirLista(filtrados);
}

function listarAprobados() {
  let filtrados = escuela.filter(e => e.getPromedio() >= 6);
  imprimirLista(filtrados);
}

function buscarMejor() {
  if (escuela.length == 0) return;
  let mejor = escuela.reduce((a, b) => a.getPromedio() > b.getPromedio() ? a : b);
  imprimirUno(mejor, "Mejor promedio");
}

function buscarPorNombre() {
  let nombre = document.getElementById("buscarNombre").value.toLowerCase();
  let filtrado = escuela.find(e => e.nombre.toLowerCase() == nombre);
  if (filtrado) imprimirUno(filtrado, "Encontrado");
  else document.getElementById("resultado").innerHTML = "No encontrado ";
}

function estadisticas() {
  if (escuela.length == 0) return;
  let suma = escuela.reduce((acc, e) => acc + e.getPromedio(), 0);
  let promGeneral = (suma / escuela.length).toFixed(2);
  document.getElementById("resultado").innerHTML = `Promedio general: ${promGeneral}`;
}

function imprimirLista(lista) {
  let res = document.getElementById("resultado");
  res.innerHTML = "";

  if (lista.length == 0) {
    res.innerHTML = "No encontrado ";
    return;
  }

  lista.forEach(e => {
    let p = document.createElement("li");
    p.className = "list-group-item";
    p.innerHTML = `${e.nombre} - Curso: ${e.curso} - Prom: ${e.getPromedio().toFixed(2)}`;
    res.appendChild(p);
  });
}

function imprimirUno(e, txt) {
  document.getElementById("resultado").innerHTML =
    `${txt}: ${e.nombre} - Curso: ${e.curso} - Prom: ${e.getPromedio().toFixed(2)}`;
}
