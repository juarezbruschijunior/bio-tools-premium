/**
 * vo2max.js - Calculadora de Capacidade Aeróbica
 * Protocolos: Cooper, Rockport e Astrand
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('vo2-form');
    const protocoloSelect = document.getElementById('protocolo');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');

    // 1. Alternar Campos por Protocolo
    protocoloSelect.addEventListener('change', () => {
        document.querySelectorAll('.protocol-fields').forEach(f => f.classList.add('hidden'));
        const activeFieldId = `fields-${protocoloSelect.value}`;
        document.getElementById(activeFieldId).classList.remove('hidden');
    });

    // 2. Lógica de Cálculo
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const protocolo = protocoloSelect.value;
        let vo2 = 0;

        try {
            if (protocolo === 'cooper') {
                const distancia = parseFloat(document.getElementById('distancia').value);
                if (!distancia || distancia <= 0) throw new Error("Informe uma distância válida.");
                // Fórmula Cooper: (distancia - 504.9) / 44.9
                vo2 = (distancia - 504.9) / 44.9;
            } 
            else if (protocolo === 'rockport') {
                const pesoKg = parseFloat(document.getElementById('peso').value);
                const idade = parseFloat(document.getElementById('idade').value);
                const sexo = parseInt(document.querySelector('input[name="sexo"]:checked').value);
                const tempo = parseFloat(document.getElementById('tempo').value);
                const fcFinal = parseFloat(document.getElementById('fc-final').value);

                if (!pesoKg || !idade || !tempo || !fcFinal) throw new Error("Preencha todos os campos.");

                // Rockport usa peso em libras: 1kg = 2.20462 lbs
                const pesoLb = pesoKg * 2.20462;
                
                // Fórmula Rockport: 132.853 – (0.0769 × pesoLb) – (0.3877 × idade) + (6.315 × sexo) – (3.2649 × tempo) – (0.1565 × FCfinal)
                vo2 = 132.853 - (0.0769 * pesoLb) - (0.3877 * idade) + (6.315 * sexo) - (3.2649 * tempo) - (0.1565 * fcFinal);
            } 
            else if (protocolo === 'astrand') {
                const carga = parseFloat(document.getElementById('carga').value);
                const peso = parseFloat(document.getElementById('peso-astrand').value);

                if (!carga || !peso) throw new Error("Preencha carga e peso.");
                // Fórmula Astrand Simplificada: (Carga × 10.8 / Peso) + 7
                vo2 = (carga * 10.8 / peso) + 7;
            }

            exibirResultado(vo2);
        } catch (err) {
            alert(err.message);
        }
    });

    function exibirResultado(valor) {
        if (valor < 0) valor = 0;
        
        const resValue = document.getElementById('res-vo2');
        const resClass = document.getElementById('res-classificacao');
        
        resValue.innerHTML = `${valor.toFixed(1)} <small>ml/kg/min</small>`;
        
        // Classificação Simplificada (ACSM Geral)
        let classificacao = "";
        let corClass = "";

        if (valor >= 50) {
            classificacao = "Excelente";
            corClass = "class-excelente";
        } else if (valor >= 40) {
            classificacao = "Bom";
            corClass = "class-bom";
        } else if (valor >= 30) {
            classificacao = "Regular";
            corClass = "class-regular";
        } else {
            classificacao = "Baixo";
            corClass = "class-baixo";
        }

        resClass.innerText = `Classificação: ${classificacao}`;
        resClass.className = corClass;

        form.classList.add('hidden');
        resultArea.classList.remove('hidden');
        
        // Scroll para o resultado
        resultArea.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    btnRecalc.addEventListener('click', () => {
        form.reset();
        form.classList.remove('hidden');
        resultArea.classList.add('hidden');
    });
});
