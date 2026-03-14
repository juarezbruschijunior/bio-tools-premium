document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('tmb-form');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent page reload

            // Get form values
            const sexo = document.querySelector('input[name="sexo"]:checked').value;
            const idade = parseInt(document.getElementById('idade').value);
            const pesoVal = parseFloat(document.getElementById('peso').value);
            const altura = parseFloat(document.getElementById('altura').value);
            const formula = document.getElementById('formula').value;
            const fatorAtividade = parseFloat(document.getElementById('fator_atividade').value);

            let tmb = 0;

            // Calculate TMB based on chosen scientific formula
            if (formula === 'mifflin') {
                // Mifflin-St Jeor (1990)
                if (sexo === 'masculino') {
                    tmb = (10 * pesoVal) + (6.25 * altura) - (5 * idade) + 5;
                } else {
                    tmb = (10 * pesoVal) + (6.25 * altura) - (5 * idade) - 161;
                }
            } else if (formula === 'harris') {
                // Harris-Benedict (Revised 1984)
                if (sexo === 'masculino') {
                    tmb = 88.362 + (13.397 * pesoVal) + (4.799 * altura) - (5.677 * idade);
                } else {
                    tmb = 447.593 + (9.247 * pesoVal) + (3.098 * altura) - (4.330 * idade);
                }
            }

            // Calculate GET (Gasto Energético Total)
            const get = tmb * fatorAtividade;

            // Standard Macros Distribution for Maintenance (50% Carbs, 25% Prots, 25% Fats)
            // 1g Carb = 4kcal, 1g Prot = 4kcal, 1g Fat = 9kcal
            const kcalCarbs = get * 0.50;
            const kcalProt = get * 0.25;
            const kcalFat = get * 0.25;

            const gramasCarb = kcalCarbs / 4;
            const gramasProt = kcalProt / 4;
            const gramasFat = kcalFat / 9;

            // Update DOM with formatted results (with safety guards)
            const elTmb = document.getElementById('res-tmb');
            const elGet = document.getElementById('res-get');
            const elCarb = document.getElementById('res-carb');
            const elProt = document.getElementById('res-prot');
            const elFat = document.getElementById('res-fat');

            if (elTmb) elTmb.innerHTML = `${Math.round(tmb)} <small>kcal/dia</small>`;
            if (elGet) elGet.innerHTML = `${Math.round(get)} <small>kcal/dia</small>`;
            
            if (elCarb) elCarb.innerText = `${Math.round(gramasCarb)}g`;
            if (elProt) elProt.innerText = `${Math.round(gramasProt)}g`;
            if (elFat) elFat.innerText = `${Math.round(gramasFat)}g`;

            // Update Infographic Card
            const infoTmb = document.getElementById('info-tmb');
            const infoGet = document.getElementById('info-get');
            if (infoTmb) infoTmb.innerText = Math.round(tmb);
            if (infoGet) infoGet.innerText = Math.round(get);

            // UI Transitions
            form.classList.add('hidden');
            resultArea.classList.remove('hidden');
            
            // Scroll to results smoothly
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
