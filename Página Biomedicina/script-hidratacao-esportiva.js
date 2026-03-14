document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('hidra-form');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const pesoBase = parseFloat(document.getElementById('peso-base').value);
            const tipoCalculo = document.getElementById('tipo-calculo').value;
            
            // Dom Element Handlers
            const cardSudorese = document.getElementById('card-sudorese-result');
            const barIntra = document.getElementById('bar-intra');
            const barPos = document.getElementById('bar-pos');
            const barDiario = document.getElementById('bar-diario');

            if (tipoCalculo === 'estimativa') {
                // Cálculo Diário Simples (35ml/kg a 50ml/kg dependendo se treina)
                // Assumindo que a pessoa que usa o site treina -> 40ml/kg a 50ml/kg
                const necessidadeDiaria = pesoBase * 45; // 45ml/kg (Esportistas amadores/intermediários)
                
                const litrosDiario = (necessidadeDiaria / 1000).toFixed(1);

                // UI Reset para modo Estimativa
                cardSudorese.style.display = 'none';
                barIntra.style.display = 'none';
                barPos.style.display = 'none';

                // Pré Treino Genérico ACSM (5-7 ml/kg)
                const preTreino = Math.round(pesoBase * 6);
                
                document.getElementById('res-pre').innerText = `${preTreino} ml`;
                document.getElementById('res-agua-kcal').innerText = `${aguaPorKcal.toFixed(3)} L`;
            document.getElementById('res-agua-total').innerText = `${totalAgua.toFixed(1)} Litros`;

            // Update Infographic Card
            const infoWater = document.getElementById('info-water');
            const infoTotalWater = document.getElementById('info-total-water');
            if (infoWater) infoWater.innerText = `${aguaPorKcal.toFixed(2)}L`;
            if (infoTotalWater) infoTotalWater.innerText = `${totalAgua.toFixed(1)}L`;
                document.getElementById('res-diario').innerText = `${litrosDiario} Litros`;
                barDiario.style.display = 'flex';

            } else {
                // Protocolo de Taxa de Sudorese (Sweat Rate) - Científico e Específico
                const pesoFinal = parseFloat(document.getElementById('peso-final').value);
                const tempoH = parseFloat(document.getElementById('tempo').value);
                let ingestao = document.getElementById('ingestao').value;
                
                if(!ingestao) ingestao = 0; // Se não bebeu nada = 0
                else ingestao = parseFloat(ingestao);

                // Passos do cálculo
                // 1. Converter kg perdidos em ml (1kg = 1000ml)
                const perdaPesoKgs = pesoBase - pesoFinal;
                const perdaPesoMls = perdaPesoKgs * 1000;

                // 2. Déficit Hídrico Bruto (Perda + o que ele já bebeu no treino e suou também)
                const suorTotalMls = perdaPesoMls + ingestao;

                // 3. Taxa de Sudorese (Sweat Rate)
                const taxaSudorese = suorTotalMls / tempoH;

                // 4. Reposição Pós-treino recomendada (1.5x a perda de peso para cobrir o débito urinário)
                // ACSM diz: 1.25L - 1.5L para cada KG. (Vamos usar 1.5)
                const reposicaoPosMls = perdaPesoKgs * 1500;

                // Pré Treino Genérico ACSM
                const preTreino = Math.round(pesoBase * 6);
                
                // Intra-treino (Substituir o que perde - limitar se a taxa for bizarramente alta)
                // Recomendado beber a cada 15 min. Logo, TaxaSudorese / 4 (assumindo que seja reposta 100%)
                const intraTreino15m = Math.round(taxaSudorese / 4);

                // Update DOM para Sudorese
                document.getElementById('res-taxa').innerHTML = `${Math.round(taxaSudorese)} <small>ml/hora</small>`;
                document.getElementById('res-pre').innerText = `~${preTreino} ml`;
                document.getElementById('res-intra').innerText = `${intraTreino15m} ml a cada 15 min (Ou ${Math.round(taxaSudorese)} ml/h)`;
                
                if (reposicaoPosMls <= 0) {
                    document.getElementById('res-pos').innerText = `Hidratação Intra-treino foi excessiva ou Perfeita (0 ml)`;
                } else {
                    document.getElementById('res-pos').innerText = `${Math.round(reposicaoPosMls/1000 * 10) / 10} Litros (Beber gradativamente pelas próximas horas)`;
                }

                // UI Changes
                cardSudorese.style.display = 'block';
                barIntra.style.display = 'flex';
                barPos.style.display = 'flex';
                barDiario.style.display = 'none'; // Esconde o geral, foca só no treino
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
