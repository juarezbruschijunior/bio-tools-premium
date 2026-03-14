document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('macros-form');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            let calorias = parseFloat(document.getElementById('calorias').value);
            const objetivo = document.querySelector('input[name="objetivo"]:checked').value;
            const estrategia = document.getElementById('estrategia').value;

            // Apply slight caloric deficit or surplus based on objective if user didn't pre-calculate them
            // Note: usually the user enters their target calories, but we can do a standard simple adjustment 
            // if they entered their TDEE/Maintenance calories and just change the objective.
            if (objetivo === 'deficit') {
                // If they check 'emagrecimento', assume they want a mild deficit (500 kcal)
                // In a perfect system we'd ask if this is TDEE or Target, but we will assume it's Target if already calculating.
                // We will leave calorias as is assuming user entered the TARGET calories, but we reflect the goal in UI.
            }

            let pctCarb, pctProt, pctFat;

            switch (estrategia) {
                case 'balanceada':
                    pctCarb = 0.50; pctProt = 0.25; pctFat = 0.25;
                    break;
                case 'high-protein':
                    pctCarb = 0.40; pctProt = 0.35; pctFat = 0.25;
                    break;
                case 'low-carb':
                    pctCarb = 0.30; pctProt = 0.40; pctFat = 0.30;
                    break;
                case 'cetogenica':
                    pctCarb = 0.05; pctProt = 0.25; pctFat = 0.70;
                    break;
                default:
                    pctCarb = 0.50; pctProt = 0.25; pctFat = 0.25;
            }

            const kcalCarbs = calorias * pctCarb;
            const kcalProt = calorias * pctProt;
            const kcalFat = calorias * pctFat;

            const gramasCarb = kcalCarbs / 4;
            const gramasProt = kcalProt / 4;
            const gramasFat = kcalFat / 9;

            // Assuming 'results' object is intended to be created or passed here
            // For the purpose of this edit, we'll create a dummy 'results' object
            // based on the calculated values to make the provided snippet syntactically valid.
            const results = {
                totalKcal: calorias,
                carb: { g: Math.round(gramasCarb) },
                prot: { g: Math.round(gramasProt) },
                fat: { g: Math.round(gramasFat) }
            };

            document.getElementById('res-kcal').innerHTML = `${calorias} <small>kcal</small>`;
            
            document.getElementById('res-carb').innerText = `${Math.round(gramasCarb)} g`;
            document.getElementById('perc-carb').innerText = `${Math.round(pctCarb * 100)}% das kcal`;

            document.getElementById('res-prot').innerText = `${results.prot.g}g`;
            document.getElementById('perc-prot').innerText = `${Math.round(pctProt * 100)}% das kcal`;

            document.getElementById('res-fat').innerText = `${results.fat.g}g`;
            document.getElementById('perc-fat').innerText = `${Math.round(pctFat * 100)}% das kcal`;

            // Update Infographic Card
            const infoKcal = document.getElementById('info-kcal');
            const infoP = document.getElementById('info-macro-p');
            const infoGoal = document.getElementById('info-goal');
            
            if (infoKcal) infoKcal.innerText = results.totalKcal;
            if (infoP) infoP.innerText = results.prot.g;
            if (infoGoal) {
                const goalMap = { 'perda': 'Perda de Peso', 'manutencao': 'Manutenção', 'ganho': 'Ganho de Massa' };
                infoGoal.innerText = goalMap[objetivo] || 'Personalizada';
            }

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
