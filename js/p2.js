
function clasificar() {
    const codigo = document.getElementById('codigo').value.trim();
    const resultado = document.getElementById('resultado');

    if (!/^[0-9]{3}$/.test(codigo)) {
        resultado.textContent = 'El código debe tener exactamente 3 dígitos numéricos.';
        resultado.className = 'resultado error';
        return;
    }

    let digitosPares = 0;
    for (let i = 0; i < codigo.length; i++) {
        const d = Number(codigo[i]);
        if (d % 2 === 0) {
            digitosPares++;
        }
    }

    let categoria = '';
    if (digitosPares === 3) {
        categoria = 'Director General';
    } else if (digitosPares === 2) {
        categoria = 'Directivo';
    } else if (digitosPares === 1) {
        categoria = 'Staff';
    } else {
        categoria = 'Seguridad';
    }

    resultado.textContent = 'Categoría del empleado: ' + categoria + '.';
    resultado.className = 'resultado';
}
