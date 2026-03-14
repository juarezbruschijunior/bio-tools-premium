document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('pace-form');
    const resultArea = document.getElementById('calc-result');
    const btnRecalc = document.getElementById('btn-recalc');

    // Helper: Formata Segundos totais para MM:SS
    function secToMinSec(totalSeconds) {
        const m = Math.floor(totalSeconds / 60);
        const s = Math.floor(totalSeconds % 60);
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    // Helper: Formata Segundos para HH:MM:SS
    function secToHrMinSec(totalSeconds) {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = Math.floor(totalSeconds % 60);
        if(h > 0) return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const min = parseInt(document.getElementById('tempo-min').value);
            const seg = parseInt(document.getElementById('tempo-seg').value);
            const distBase = parseFloat(document.getElementById('distancia').value);
            const distAlvo = parseFloat(document.getElementById('objetivo').value);

            // 1. Converter tempo de entrada para Segundos Totais
            const tempoBaseSegundos = (min * 60) + seg;

            // 2. Aplicar Equação de Predição (Peter Riegel: T2 = T1 * (D2 / D1)^1.08)
            const tempoAlvoSegundos = tempoBaseSegundos * Math.pow((distAlvo / distBase), 1.08);
            
            // 3. Paces Médios
            const paceAlvoSegsPorKm = tempoAlvoSegundos / distAlvo;
            const paceBaseSegsPorKm = tempoBaseSegundos / distBase;

            // 4. --- CÁLCULO DE ZONAS (Base: Pace Alvo da Prova) ---
            const paceAlvo = paceAlvoSegsPorKm; 

            // Offsets profissionais e realistas (segundos por km)
            let offsetRodagem, offsetTempo, offsetLongo, offsetIntervalo;

            if (distAlvo <= 5) {
                offsetRodagem = 100;  
                offsetTempo = 25;    
                offsetLongo = 130;   
                offsetIntervalo = -7; 
            } else if (distAlvo <= 10) {
                offsetRodagem = 90;
                offsetTempo = 20;
                offsetLongo = 110;
                offsetIntervalo = -10;
            } else if (distAlvo <= 21.1) {
                offsetRodagem = 80;
                offsetTempo = 15;
                offsetLongo = 90;
                offsetIntervalo = -12;
            } else { // Maratona
                offsetRodagem = 70;
                offsetTempo = 10;
                offsetLongo = 75;
                offsetIntervalo = -15;
            }

            const paceRodagemVal = paceAlvo + offsetRodagem;
            const paceTempoVal = paceAlvo + offsetTempo;
            const paceLongoVal = paceAlvo + offsetLongo;
            const paceIntervaloVal = paceAlvo + offsetIntervalo;

            // Update UI - Top Cards
            const paceStr = secToMinSec(paceAlvo);
            const speed = 3600 / paceAlvo;

            const elLabelProva = document.getElementById('label-prova');
            const elResPace = document.getElementById('res-pace-prova');
            const elResTempo = document.getElementById('res-tempo-prova');

            if (elLabelProva) elLabelProva.innerText = `${distAlvo} km`;
            if (elResPace) elResPace.innerHTML = `${paceStr} <small>min/km</small>`;
            if (elResTempo) elResTempo.innerText = secToHrMinSec(tempoAlvoSegundos);

            // Update UI - Planilha (Zonas)
            const elPaceRodagem = document.getElementById('pace-rodagem');
            const elPaceTempo = document.getElementById('pace-tempo');
            const elPaceLongo = document.getElementById('pace-longo');

            if (elPaceRodagem) elPaceRodagem.innerText = `${secToMinSec(paceRodagemVal)} / km`;
            if (elPaceTempo) elPaceTempo.innerText = `${secToMinSec(paceTempoVal)} / km`;
            if (elPaceLongo) elPaceLongo.innerText = `${secToMinSec(paceLongoVal)} / km`;

            // Sugestão de Distâncias
            const elDistRodagem = document.getElementById('dist-rodagem');
            const elDistTempo = document.getElementById('dist-tempo');
            const elDistLongo = document.getElementById('dist-longo');

            let dRod = "", dTem = "", dLon = "";
            if (distAlvo <= 5) {
                dRod = "6 a 8"; dTem = "3 a 4"; dLon = "8 a 10";
            } else if (distAlvo <= 10) {
                dRod = "8 a 10"; dTem = "5 a 6"; dLon = "12 a 15";
            } else if (distAlvo <= 21.1) {
                dRod = "10 a 12"; dTem = "7 a 9"; dLon = "16 a 18";
            } else { // Maratona
                dRod = "12 a 16"; dTem = "10 a 14"; dLon = "24 a 32";
            }

            if (elDistRodagem) elDistRodagem.innerText = dRod;
            if (elDistTempo) elDistTempo.innerText = dTem;
            if (elDistLongo) elDistLongo.innerText = dLon;

            // --- TIROS REFINADOS ---
            const res200 = ((paceIntervaloVal - 15) / 1000) * 200; 
            const res400 = ((paceIntervaloVal - 10) / 1000) * 400;
            const res800 = (paceIntervaloVal / 1000) * 800;
            const res1000 = (paceIntervaloVal / 1000) * 1000;

            let reps200, reps400, reps800, reps1000, volTiros = "";
            if (distAlvo <= 5) {
                reps200 = 10; reps400 = 8; reps800 = 4; reps1000 = 3; volTiros = "2 a 3";
            } else if (distAlvo <= 10) {
                reps200 = 12; reps400 = 10; reps800 = 5; reps1000 = 4; volTiros = "4 a 5";
            } else if (distAlvo <= 21.1) {
                reps200 = 16; reps400 = 12; reps800 = 6; reps1000 = 5; volTiros = "6 a 8";
            } else { // Maratona
                reps200 = 20; reps400 = 16; reps800 = 8; reps1000 = 6; volTiros = "8 a 10";
            }

            const elQtd200 = document.getElementById('qtd-200');
            const elQtd400 = document.getElementById('qtd-400');
            const elQtd800 = document.getElementById('qtd-800');
            const elQtd1000 = document.getElementById('qtd-1000');
            const elTiro200 = document.getElementById('tiro-200');
            const elTiro400 = document.getElementById('tiro-400');
            const elTiro800 = document.getElementById('tiro-800');
            const elTiro1000 = document.getElementById('tiro-1000');
            const elVolTiros = document.getElementById('vol-tiros');

            const elPausa200 = document.getElementById('pausa-200');
            const elPausa400 = document.getElementById('pausa-400');
            const elPausa800 = document.getElementById('pausa-800');
            const elPausa1000 = document.getElementById('pausa-1000');

            if (elVolTiros) elVolTiros.innerText = volTiros;
            if (elQtd200) elQtd200.innerText = `${reps200}x`;
            if (elQtd400) elQtd400.innerText = `${reps400}x`;
            if (elQtd800) elQtd800.innerText = `${reps800}x`;
            if (elQtd1000) elQtd1000.innerText = `${reps1000}x`;
            
            if (elTiro200) elTiro200.innerText = `${Math.round(res200)}s`;
            if (elTiro400) elTiro400.innerText = `${Math.round(res400)}s`;
            if (elTiro800) elTiro800.innerText = secToMinSec(res800);
            if (elTiro1000) elTiro1000.innerText = secToMinSec(res1000);

            // Pausas Científicas Dinâmicas (Relação Esforço:Pausa otimizada para amadores)
            if (elPausa200) elPausa200.innerText = `${Math.round(res200)}s`; 
            if (elPausa400) elPausa400.innerText = `${Math.round(res400 * 0.75)}s`;
            if (elPausa800) elPausa800.innerText = secToMinSec(res800 * 0.6);
            if (elPausa1000) elPausa1000.innerText = secToMinSec(res1000 * 0.6);

            // Objetivo de Evolução
            const elObjMelhora = document.getElementById('obj-melhora');
            const elTextoMelhora = document.getElementById('texto-melhora');

            if (elObjMelhora && elTextoMelhora) {
                const pacePrevistoAlvo = paceAlvo; 
                const pctMelhora = (distAlvo < 10) ? 0.975 : 0.985;
                const paceMetaAlvo = pacePrevistoAlvo * pctMelhora; 
                
                const pacePrevistoStr = secToMinSec(pacePrevistoAlvo);
                const paceMetaStr = secToMinSec(paceMetaAlvo);
                
                let semanasCiclo = 8;
                let semanaReTeste = 6;
                
                if (distAlvo > 21) {
                    semanasCiclo = 16;
                    semanaReTeste = 12;
                } else if (distAlvo > 10) {
                    semanasCiclo = 12;
                    semanaReTeste = 8;
                }

                elTextoMelhora.innerHTML = `
                    Sua condição atual prevê um pace de <strong>${pacePrevistoStr}/km</strong> para a distância de ${distAlvo}km. 
                    Com este ciclo de <strong>${semanasCiclo} semanas</strong>, o objetivo é elevar sua fisiologia para alcançar o pace de <strong>${paceMetaStr}/km</strong>.
                    <br><br>
                    <ion-icon name="refresh-circle-outline"></ion-icon> <strong>Recomendação Científica:</strong> 
                    Para acompanhar sua evolução fisiológica, sugerimos <strong>refazer o Teste de 3km no final da semana ${semanaReTeste}</strong> e atualizar seus ritmos na calculadora. 
                    Isso garante que os treinos continuem desafiadores e precisos para o seu novo patamar de performance.`;
                elObjMelhora.style.display = 'block';
            }

            // Update Infographic Card
            const infoPace = document.getElementById('info-pace');
            const infoSpeed = document.getElementById('info-speed');
            const infoRunGoal = document.getElementById('info-run-goal');
            
            if (infoPace) infoPace.innerText = paceStr;
            if (infoSpeed) infoSpeed.innerText = `${speed.toFixed(1)} km/h`;
            if (infoRunGoal) infoRunGoal.innerText = `Meta ${distAlvo}km`;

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
