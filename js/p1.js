
function calcular() {
    const edad = Number(document.getElementById('edad').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(edad) || edad < 0) {
        resultado.textContent = 'Por favor, ingresa una edad válida.';
        resultado.className = 'resultado error';
        return;
    }

    let mensaje = '';

    if (edad > 1 && edad < 4) {
        mensaje = 'La persona entra gratis.';
    } else if (edad >= 4 && edad <= 8) {
        mensaje = 'La entrada cuesta $2.00.';
    } else if (edad >= 9 && edad <= 16) {
        mensaje = 'La entrada cuesta $5.00.';
    } else if (edad >= 17 && edad <= 35) {
        mensaje = 'La entrada cuesta $7.00.';
    } else if (edad > 35) {
        mensaje = 'La entrada cuesta $10.00.';
    } else {
        mensaje = 'La persona no paga entrada.';
    }

    resultado.textContent = mensaje;
    resultado.className = 'resultado';
}
