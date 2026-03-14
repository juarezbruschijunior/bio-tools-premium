/**
 * zonasfc.js - Calculadora de Zonas de Treinamento
 * Fórmulas: Tanaka, Tradicional e Karvonen
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('fc-form');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');
    const zonesBody = document.getElementById('zones-body');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const idade = parseInt(document.getElementById('idade').value);
        const fcRepousoInput = document.getElementById('fc-repouso').value;
        const fcRepouso = fcRepousoInput ? parseInt(fcRepousoInput) : 0;
        const metodo = document.getElementById('metodo').value;

        if (!idade || idade <= 0) {
            exibirErro("Por favor, informe uma idade válida maior que zero.");
            return;
        }

        if (fcRepousoInput && fcRepouso < 30) {
            exibirErro("A frequência cardíaca de repouso deve ser pelo menos 30 bpm.");
            return;
        }

        // 1. Calcular FC Máxima
        let fcMax = 0;
        if (metodo === 'tanaka') {
            fcMax = 208 - (0.7 * idade);
        } else {
            fcMax = 220 - idade;
        }

        // 2. Definir Método Final (Simples ou Karvonen)
        const isKarvonen = fcRepouso > 30 && fcRepouso < fcMax;
        const fcReserva = fcMax - fcRepouso;
        
        document.getElementById('metodo-usado-msg').innerText = isKarvonen 
            ? `Calculado via Método de Karvonen (FC de Reserva)` 
            : `Calculado via Percentual Simples da FCmáx`;

        // 3. Montar Zonas
        const zonas = [
            { id: 1, label: 'Z1', intensity: '50-60%', desc: 'Recuperação / Aquecimento', min: 0.50, max: 0.60 },
            { id: 2, label: 'Z2', intensity: '60-70%', desc: 'Base Aeróbica / Queima', min: 0.60, max: 0.70 },
            { id: 3, label: 'Z3', intensity: '70-80%', desc: 'Resistência Aeróbica', min: 0.70, max: 0.80 },
            { id: 4, label: 'Z4', intensity: '80-90%', desc: 'Limiar Anaeróbico', min: 0.80, max: 0.90 },
            { id: 5, label: 'Z5', intensity: '90-100%', desc: 'Esforço Máximo / VO2', min: 0.90, max: 1.00 }
        ];

        zonesBody.innerHTML = '';
        
        zonas.forEach(z => {
            let bpmMin, bpmMax;
            
            if (isKarvonen) {
                // Karvonen: (FCReserva * %Intensidade) + FCRepouso
                bpmMin = Math.round((fcReserva * z.min) + fcRepouso);
                bpmMax = Math.round((fcReserva * z.max) + fcRepouso);
            } else {
                // Simples: FCMax * %Intensidade
                bpmMin = Math.round(fcMax * z.min);
                bpmMax = Math.round(fcMax * z.max);
            }

            const row = document.createElement('tr');
            row.className = `zona-${z.id}`;
            row.innerHTML = `
                <td><strong>${z.label}</strong></td>
                <td><span class="intensity-badge">${z.intensity}</span></td>
                <td><strong>${bpmMin} - ${bpmMax}</strong> <small>bpm</small></td>
                <td>${z.desc}</td>
            `;
            zonesBody.appendChild(row);
        });

        document.getElementById('res-fc-max').innerHTML = `${Math.round(fcMax)} <small>bpm</small>`;
        
        form.classList.add('hidden');
        resultArea.classList.remove('hidden');
        resultArea.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    function exibirErro(mensagem) {
        // Criar um elemento de alerta temporário
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #fee2e2;
            color: #991b1b;
            padding: 15px 25px;
            border-radius: 8px;
            border-left: 4px solid #ef4444;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 9999;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
        `;
        errorDiv.innerText = mensagem;
        document.body.appendChild(errorDiv);

        setTimeout(() => {
            errorDiv.style.opacity = '0';
            errorDiv.style.transition = 'opacity 0.5s ease';
            setTimeout(() => errorDiv.remove(), 500);
        }, 4000);
    }

    btnRecalc.addEventListener('click', () => {
        form.reset();
        form.classList.remove('hidden');
        resultArea.classList.add('hidden');
    });
});
