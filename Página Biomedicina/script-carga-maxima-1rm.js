document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('rm-form');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const carga = parseFloat(document.getElementById('carga').value);
            const reps = parseInt(document.getElementById('reps').value);
            const formula = document.getElementById('formula').value;

            let maxRm = 0;

            // Apply selected scientific formula
            switch (formula) {
                case 'brzycki':
                    // Brzycki (1993)
                    maxRm = carga / (1.0278 - (0.0278 * reps));
                    break;
                case 'epley':
                    // Epley (1985)
                    maxRm = carga * (1 + (0.0333 * reps));
                    break;
                case 'lombardi':
                    // Lombardi (1989)
                    maxRm = carga * Math.pow(reps, 0.10);
                    break;
                case 'oconner':
                    // O'Conner et al. (1989)
                    maxRm = carga * (1 + (0.025 * reps));
                    break;
                default:
                    maxRm = carga / (1.0278 - (0.0278 * reps));
            }

            // Cap the output to the entered weight if they only did 1 rep
            if (reps === 1) maxRm = carga;

            // Set main result limit
            const finalRm = Math.round(maxRm);

            // Update main big number (with safety guard)
            const elResLg = document.getElementById('res-1rm');
            if (elResLg) elResLg.innerHTML = `${finalRm} <small>kg</small>`;
            
            // Update Infographic Card (with safety guards)
            const info1rm = document.getElementById('info-1rm');
            const infoLevel = document.getElementById('info-level');
            if (info1rm) info1rm.innerText = `${finalRm}kg`;
            if (infoLevel) infoLevel.innerText = `${reps} Reps Máx`;
            
            // Generate the kinetic curve table based on 1RM (with safety guards)
            const elC100 = document.getElementById('carga-100');
            const elC90 = document.getElementById('carga-90');
            const elC80 = document.getElementById('carga-80');
            const elC70 = document.getElementById('carga-70');
            const elC60 = document.getElementById('carga-60');

            if (elC100) elC100.innerText = `${finalRm} kg`;
            if (elC90) elC90.innerText = `${Math.round(finalRm * 0.90)} kg`;
            if (elC80) elC80.innerText = `${Math.round(finalRm * 0.80)} kg`;
            if (elC70) elC70.innerText = `${Math.round(finalRm * 0.70)} kg`;
            if (elC60) elC60.innerText = `${Math.round(finalRm * 0.60)} kg`;

            // UI Transitions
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
