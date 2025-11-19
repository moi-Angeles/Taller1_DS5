
function evaluarClima() {
    const t = Number(document.getElementById('temp').value);
    const h = Number(document.getElementById('hum').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(t) || isNaN(h)) {
        resultado.textContent = 'Ingresa valores numéricos válidos para temperatura y humedad.';
        resultado.className = 'resultado error';
        return;
    }

    if (h < 0 || h > 100) {
        resultado.textContent = 'La humedad debe estar entre 0% y 100%.';
        resultado.className = 'resultado error';
        return;
    }

    let mensaje = '';

    if (t < 10) {
        mensaje = 'Clima frío.';
    } else if (t >= 10 && t <= 25 && h < 60) {
        mensaje = 'Clima templado y seco.';
    } else if (t >= 10 && t <= 25 && h >= 60) {
        mensaje = 'Clima templado y húmedo.';
    } else if (t >= 26 && t <= 35) {
        mensaje = 'Clima cálido.';
    } else if (t > 35) {
        mensaje = 'Clima caluroso extremo, mantente hidratado.';
    } else {
        mensaje = 'Valores fuera de rango, verifica los datos.';
    }

    resultado.textContent = mensaje;
    resultado.className = 'resultado';
}
