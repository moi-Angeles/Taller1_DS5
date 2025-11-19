
function calcularPendiente() {
    const x1 = Number(document.getElementById('x1').value);
    const y1 = Number(document.getElementById('y1').value);
    const x2 = Number(document.getElementById('x2').value);
    const y2 = Number(document.getElementById('y2').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
        resultado.textContent = 'Ingresa valores numéricos válidos en todos los campos.';
        resultado.className = 'resultado error';
        return;
    }

    if (x1 === x2) {
        resultado.textContent = 'La recta es vertical, la pendiente es indefinida.';
        resultado.className = 'resultado error';
        return;
    }

    const m = (y2 - y1) / (x2 - x1);
    resultado.textContent = 'La pendiente de la recta es m = ' + m.toFixed(2) + '.';
    resultado.className = 'resultado';
}
