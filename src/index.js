import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Contador global
let contador = 0;

// Precedencia de operadores
const precedencia = { "+":1, "-":1, "*":2, "/":2, "^":3 };

// Infijo a Postfijo
const infijoAPostfijo = (expresion) => {
  const salida = [];
  const pila = [];
  const tokens = expresion.split(" ");
  
  for (let i=0; i<tokens.length; i++) {
    const token = tokens[i];
    if(!isNaN(token)) {
      salida.push(token);
    } else if(token=="(") {
      pila.push(token);
    } else if(token==")") {
      while(pila.length>0 && pila[pila.length-1]!="(") {
        salida.push(pila.pop());
      }
      pila.pop();
    } else {
      while(pila.length>0 && precedencia[pila[pila.length-1]] >= precedencia[token]) {
        salida.push(pila.pop());
      }
      pila.push(token);
    }
  }

  while(pila.length>0) {
    salida.push(pila.pop());
  }

  return salida.join(" ");
};

// Infijo a Prefijo
const infijoAPrefijo = (expresion) => {
  const tokens = expresion.split(" ").reverse();
  const salida = [];
  const pila = [];

  for (let i=0; i<tokens.length; i++) {
    const token = tokens[i];
    if(!isNaN(token)) {
      salida.push(token);
    } else if(token==")") {
      pila.push(token);
    } else if(token=="(") {
      while(pila.length>0 && pila[pila.length-1]!=")") {
        salida.push(pila.pop());
      }
      pila.pop();
    } else {
      while(pila.length>0 && precedencia[pila[pila.length-1]] > precedencia[token]) {
        salida.push(pila.pop());
      }
      pila.push(token);
    }
  }

  while(pila.length>0) {
    salida.push(pila.pop());
  }

  return salida.reverse().join(" ");
};

// Evaluar Postfijo
const evaluarPostfijo = (expresion) => {
  const pila = [];
  const tokens = expresion.split(" ");

  for (let i=0; i<tokens.length; i++) {
    const token = tokens[i];
    if(!isNaN(token)) {
      pila.push(parseFloat(token));
    } else {
      const b = pila.pop();
      const a = pila.pop();
      if(token=="+") pila.push(a+b);
      else if(token=="-") pila.push(a-b);
      else if(token=="*") pila.push(a*b);
      else if(token=="/") pila.push(a/b);
      else if(token=="^") pila.push(Math.pow(a,b));
    }
  }
  return pila.pop();
};

// Evaluar Prefijo
const evaluarPrefijo = (expresion) => {
  const pila = [];
  const tokens = expresion.split(" ").reverse();

  for (let i=0; i<tokens.length; i++) {
    const token = tokens[i];
    if(!isNaN(token)) {
      pila.push(parseFloat(token));
    } else {
      const a = pila.pop();
      const b = pila.pop();
      if(token=="+") pila.push(a+b);
      else if(token=="-") pila.push(a-b);
      else if(token=="*") pila.push(a*b);
      else if(token=="/") pila.push(a/b);
      else if(token=="^") pila.push(Math.pow(a,b));
    }
  }
  return pila.pop();
};

// Procesar expresión
const procesar = () => {
  const exp = document.getElementById("expresion").value;
  if(exp=="") {
    alert("Escribe una expresión primero");
    return;
  }

  contador++;
  document.getElementById("contador").textContent = contador;

  let inicio, fin;

  // Postfijo
  inicio = Date.now();
  const postfijo = infijoAPostfijo(exp);
  fin = Date.now();
  const tiempoPost = fin - inicio;

  // Prefijo
  inicio = Date.now();
  const prefijo = infijoAPrefijo(exp);
  fin = Date.now();
  const tiempoPre = fin - inicio;

  // Evaluar Postfijo
  inicio = Date.now();
  const resPost = evaluarPostfijo(postfijo);
  fin = Date.now();
  const tiempoEvalPost = fin - inicio;

  // Evaluar Prefijo
  inicio = Date.now();
  const resPre = evaluarPrefijo(prefijo);
  fin = Date.now();
  const tiempoEvalPre = fin - inicio;

  // Mostrar resultados
  document.getElementById("infijo").textContent = exp;
  document.getElementById("postfijo").textContent = postfijo;
  document.getElementById("prefijo").textContent = prefijo;
  document.getElementById("resPostfijo").textContent = resPost;
  document.getElementById("resPrefijo").textContent = resPre;

  // Mostrar tiempos
  document.getElementById("tiempoPost").textContent = tiempoPost;
  document.getElementById("tiempoPre").textContent = tiempoPre;
  document.getElementById("tiempoEvalPost").textContent = tiempoEvalPost;
  document.getElementById("tiempoEvalPre").textContent = tiempoEvalPre;
};

// 👉 Exponer funciones globalmente para que el HTML pueda usarlas
window.procesar = procesar;
window.evaluarPostfijo = evaluarPostfijo;
window.evaluarPrefijo = evaluarPrefijo;
window.infijoAPostfijo = infijoAPostfijo;
window.infijoAPrefijo = infijoAPrefijo;
