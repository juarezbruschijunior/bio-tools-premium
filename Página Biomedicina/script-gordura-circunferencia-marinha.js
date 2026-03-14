document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('navy-form');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');

    const radioMale = document.getElementById('sexo-male');
    const radioFemale = document.getElementById('sexo-female');
    const containerQuadril = document.getElementById('container-quadril');
    const inputQuadril = document.getElementById('quadril');

    // Dynamic label updating based on Gender (Protocol Requirement)
    function updateLabels() {
        if (radioFemale && containerQuadril && inputQuadril) {
            if (radioFemale.checked) {
                containerQuadril.style.display = 'block';
                inputQuadril.setAttribute('required', 'true');
            } else {
                containerQuadril.style.display = 'none';
                inputQuadril.removeAttribute('required');
            }
        }
    }

    if (radioMale) radioMale.addEventListener('change', updateLabels);
    if (radioFemale) radioFemale.addEventListener('change', updateLabels);

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const sexInput = document.querySelector('input[name="sexo"]:checked');
            if (!sexInput) return;
            const sexo = sexInput.value;

            const altura = parseFloat(document.getElementById('altura').value);
            const pescoco = parseFloat(document.getElementById('pescoco').value);
            const cintura = parseFloat(document.getElementById('cintura').value);
            
            // Peso é Opcional, apenas logístico p/ Massas
            let pesoInput = document.getElementById('peso').value;
            let peso = pesoInput ? parseFloat(pesoInput) : 0;

            let bfPercent = 0;

            // Log10 Formula (US Navy Official Equation converted to Metric CM)
            if (sexo === 'masculino') {
                let param = cintura - pescoco;
                if (param <= 0) param = 1;
                const densidade = 1.0324 - 0.19077 * Math.log10(param) + 0.15456 * Math.log10(altura);
                bfPercent = (495 / densidade) - 450;
            } else {
                const qInput = document.getElementById('quadril');
                const quadril = qInput ? parseFloat(qInput.value) : 0;
                let param2 = cintura + quadril - pescoco;
                if (param2 <= 0) param2 = 1;
                const densidade = 1.29579 - 0.35004 * Math.log10(param2) + 0.22100 * Math.log10(altura);
                bfPercent = (495 / densidade) - 450;
            }

            // Cap absurd values
            if (bfPercent < 2) bfPercent = 2; 
            if (bfPercent > 70) bfPercent = 70;

            // ACE Classification
            let classificacao = "Indeterminado";
            let colorCode = "#1e293b";
            
            if (sexo === 'masculino') {
                if(bfPercent < 6) { classificacao = "Gordura Essencial"; colorCode = "#0ea5e9"; }
                else if(bfPercent < 14) { classificacao = "Atleta (ACE)"; colorCode = "#10b981"; }
                else if(bfPercent < 18) { classificacao = "Fitness / Fit"; colorCode = "#059669"; }
                else if(bfPercent < 25) { classificacao = "Aceitável / Médio"; colorCode = "#f59e0b"; }
                else { classificacao = "Obesidade (ACE)"; colorCode = "#ef4444"; }
            } else {
                if(bfPercent < 14) { classificacao = "Gordura Essencial"; colorCode = "#0ea5e9"; }
                else if(bfPercent < 21) { classificacao = "Atleta (ACE)"; colorCode = "#10b981"; }
                else if(bfPercent < 25) { classificacao = "Fitness / Fit"; colorCode = "#059669"; }
                else if(bfPercent < 32) { classificacao = "Aceitável / Médio"; colorCode = "#f59e0b"; }
                else { classificacao = "Obesidade (ACE)"; colorCode = "#ef4444"; }
            }

            // Update UI (with safety guards)
            const elResBf = document.getElementById('res-bf');
            if (elResBf) elResBf.innerHTML = `${bfPercent.toFixed(1)} <small>%</small>`;
            
            const txtClassifica = document.getElementById('res-classificacao');
            if (txtClassifica) {
                txtClassifica.innerText = classificacao;
                txtClassifica.style.color = colorCode;
            }

            // Mass Distribution Block
            const blockMassas = document.getElementById('peso-result-box');
            if (blockMassas) {
                if(peso > 0) {
                    const massaGorda = peso * (bfPercent / 100);
                    const massaMagra = peso - massaGorda;
                    const elResMM = document.getElementById('res-massamagra');
                    const elResMG = document.getElementById('res-massagorda');
                    if (elResMM) elResMM.innerText = `${massaMagra.toFixed(1)} kg`;
                    if (elResMG) elResMG.innerText = `${massaGorda.toFixed(1)} kg`;
                    blockMassas.style.display = 'block';
                } else {
                    blockMassas.style.display = 'none';
                }
            }

            // Update Infographic Card
            const infoNavyBf = document.getElementById('info-navy-bf');
            const infoNavyStatus = document.getElementById('info-navy-status');
            if (infoNavyBf) infoNavyBf.innerText = `${bfPercent.toFixed(1)}%`;
            if (infoNavyStatus) infoNavyStatus.innerText = classificacao;

            form.classList.add('hidden');
            resultArea.classList.remove('hidden');
            resultArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    if (btnRecalc) {
        btnRecalc.addEventListener('click', () => {
            resultArea.classList.add('hidden');
            form.classList.remove('hidden');
            form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
});
