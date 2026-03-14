document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('gordura-form');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');

    const radioMale = document.getElementById('sexo-male');
    const radioFemale = document.getElementById('sexo-female');
    
    const labelDobra1 = document.getElementById('label-dobra1');
    const labelDobra2 = document.getElementById('label-dobra2');
    const labelDobra3 = document.getElementById('label-dobra3');

    // Dynamic label updating based on Gender (Protocol Requirement)
    function updateLabels() {
        if (radioFemale.checked) {
            labelDobra1.innerText = 'Tríceps';
            labelDobra2.innerText = 'Suprailíaca';
            labelDobra3.innerText = 'Coxa';
        } else {
            labelDobra1.innerText = 'Peitoral';
            labelDobra2.innerText = 'Abdominal';
            labelDobra3.innerText = 'Coxa';
        }
    }

    radioMale.addEventListener('change', updateLabels);
    radioFemale.addEventListener('change', updateLabels);

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const sexo = document.querySelector('input[name="sexo"]:checked').value;
            const idade = parseInt(document.getElementById('idade').value);
            const peso = parseFloat(document.getElementById('peso').value);
            
            const dobra1 = parseFloat(document.getElementById('dobra1').value);
            const dobra2 = parseFloat(document.getElementById('dobra2').value);
            const dobra3 = parseFloat(document.getElementById('dobra3').value);

            const somaDobras = dobra1 + dobra2 + dobra3;
            
            let densidade, bfPercent;

            if (sexo === 'masculino') {
                // Jackson & Pollock (3 Folds) - Men
                densidade = 1.10938 - (0.0008267 * somaDobras) + (0.0000016 * Math.pow(somaDobras, 2)) - (0.0002574 * idade);
            } else {
                // Jackson & Pollock (3 Folds) - Women
                densidade = 1.0994921 - (0.0009929 * somaDobras) + (0.0000023 * Math.pow(somaDobras, 2)) - (0.0001392 * idade);
            }

            // Siri Equation to process BF%
            bfPercent = (495 / densidade) - 450;
            
            // To handle absurd inputs (safeguard limits)
            if (bfPercent < 3) bfPercent = 3; 
            if (bfPercent > 60) bfPercent = 60;

            const massaGorda = peso * (bfPercent / 100);
            const massaMagra = peso - massaGorda;

            // Simple classification estimation (ACSM approximations)
            let classificacao = "Indeterminado";
            if (sexo === 'masculino') {
                if(bfPercent < 6) classificacao = "Risco (Muito Baixo)";
                else if(bfPercent < 14) classificacao = "Atleta / Excelente";
                else if(bfPercent < 18) classificacao = "Bom / Saudável";
                else if(bfPercent < 25) classificacao = "Acima / Sobrepeso";
                else classificacao = "Obesidade";
            } else {
                if(bfPercent < 12) classificacao = "Risco (Muito Baixo)";
                else if(bfPercent < 21) classificacao = "Atleta / Excelente";
                else if(bfPercent < 25) classificacao = "Bom / Saudável";
                else if(bfPercent < 32) classificacao = "Acima / Sobrepeso";
                else classificacao = "Obesidade";
            }

            // Update UI (with safety guards)
            const elBf = document.getElementById('res-bf');
            const elMagra = document.getElementById('res-massamagra');
            const elGorda = document.getElementById('res-massagorda');
            const elClass = document.getElementById('res-classificacao');

            if (elBf) elBf.innerHTML = `${bfPercent.toFixed(1)} <small>%</small>`;
            if (elMagra) elMagra.innerText = `${massaMagra.toFixed(1)} kg`;
            if (elGorda) elGorda.innerText = `${massaGorda.toFixed(1)} kg`;
            
            if (elClass) {
                elClass.innerText = classificacao;
                if(classificacao.includes("Excelente") || classificacao.includes("Saudável")) {
                    elClass.style.color = 'var(--secondary)'; // Green
                } else if(classificacao.includes("Obesidade")) {
                    elClass.style.color = '#ef4444'; // Red
                } else {
                    elClass.style.color = 'var(--text-main)'; // Normal
                }
            }

            // Update Infographic Card
            const infoBf = document.getElementById('info-bf');
            const infoClassic = document.getElementById('info-classic');
            if (infoBf) infoBf.innerText = `${bfPercent.toFixed(1)}%`;
            if (infoClassic) infoClassic.innerText = classificacao;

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
