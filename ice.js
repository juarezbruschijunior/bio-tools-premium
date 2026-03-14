function calcularICE() {
    const cintura = parseFloat(document.getElementById('cintura').value);
    const estatura = parseFloat(document.getElementById('estatura').value);
    const resultArea = document.getElementById('resultado-ice');
    const iceVal = document.getElementById('ice-val');
    const iceDesc = document.getElementById('ice-desc');
    const iceCard = document.getElementById('ice-card');
    const iceIcon = document.getElementById('ice-icon');

    if (!cintura || !estatura) {
        alert("Preencha todos os campos corretamente.");
        return;
    }

    const ice = cintura / estatura;
    iceVal.innerText = ice.toFixed(2);
    
    iceCard.classList.remove('healthy', 'risk');
    
    if (ice < 0.5) {
        iceCard.classList.add('healthy');
        iceIcon.name = "checkmark-circle-outline";
        iceDesc.innerText = "Baixo risco cardiometabólico. Mantenha hábitos saudáveis.";
    } else {
        iceCard.classList.add('risk');
        iceIcon.name = "alert-circle-outline";
        iceDesc.innerText = "Risco aumentado. Recomendado buscar avaliação profissional para prevenção metabólica.";
    }

    resultArea.classList.remove('hidden');
    window.scrollTo({ top: resultArea.offsetTop - 100, behavior: 'smooth' });
}
