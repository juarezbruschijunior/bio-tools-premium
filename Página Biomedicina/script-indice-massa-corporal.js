    const btnRecalc = document.getElementById('btn-recalc');

    // Pre-preenchimento via URL (Integração com Perfil)
    const urlParams = new URLSearchParams(window.location.search);
    const pesoParam = urlParams.get('peso');
    const alturaParam = urlParams.get('altura'); // Vem em metros do perfil

    if (pesoParam) document.getElementById('peso').value = pesoParam;
    if (alturaParam) {
        // Converter de metros para cm se o valor for pequeno (ex: 1.80)
        const h = parseFloat(alturaParam);
        document.getElementById('altura').value = h < 3 ? (h * 100).toFixed(0) : h;
    }

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // const sexo = document.querySelector('input[name="sexo"]:checked').value; // Usually purely BMI doesn't differ structurally, mostly age does.
            const idade = parseInt(document.getElementById('idade').value);
            const peso = parseFloat(document.getElementById('peso').value);
            const alturaCm = parseFloat(document.getElementById('altura').value);
            
            // Formula Quetelet
            const alturaM = alturaCm / 100;
            const imc = peso / (alturaM * alturaM);

            const isIdoso = idade > 60; // SBGG guideline target

            let classificacao = "";
            let colorCode = "";
            let bgColorCode = "";

            if (!isIdoso) {
                // OMS Padrão Adulto
                if (imc < 18.5) {
                    classificacao = "Magreza Grau I (Abaixo do Peso)";
                    colorCode = "#1e40af"; bgColorCode = "#bfdbfe"; // Blueish
                } else if (imc < 25) {
                    classificacao = "Eutrofia (Peso Normal e Saudável)";
                    colorCode = "#065f46"; bgColorCode = "#6ee7b7"; // Greenish
                } else if (imc < 30) {
                    classificacao = "Pré-obesidade (Sobrepeso - Grau de Risco: Alto)";
                    colorCode = "#92400e"; bgColorCode = "#fcd34d"; // Yellow/Orange
                } else if (imc < 35) {
                    classificacao = "Obesidade Grau I (Risco Muito Alto)";
                    colorCode = "#9a3412"; bgColorCode = "#fdba74"; // Orange/Red
                } else if (imc < 40) {
                    classificacao = "Obesidade Grau II (Severa - Risco Extremo)";
                    colorCode = "#991b1b"; bgColorCode = "#fca5a5"; // Red
                } else {
                    classificacao = "Obesidade Grau III (Mórbida/Grave)";
                    colorCode = "#450a0a"; bgColorCode = "#f87171"; // Dark Red
                }
            } else {
                // OPAS/SBGG - Idosos
                if (imc <= 22) {
                    classificacao = "Baixo Peso / Desnutrição e Risco de Fragilidade";
                    colorCode = "#1e40af"; bgColorCode = "#bfdbfe"; 
                } else if (imc < 27) {
                    classificacao = "Adequado (Peso Saudável Protetor na Terceira Idade)";
                    colorCode = "#065f46"; bgColorCode = "#6ee7b7";
                } else {
                    classificacao = "Sobrepeso / Obesidade para a Idade";
                    colorCode = "#991b1b"; bgColorCode = "#fca5a5";
                }
            }

            // Ideal Weights Projection (Eutrophy parameters)
            let idealMin = 18.5 * (alturaM ** 2);
            let idealMax = 24.9 * (alturaM ** 2);

            if (isIdoso) {
                idealMin = 22 * (alturaM ** 2);
                idealMax = 26.9 * (alturaM ** 2);
            }

            // Update UI (with safety guards)
            const elImc = document.getElementById('res-imc');
            const elClass = document.getElementById('res-classificacao');
            const elStatus = document.getElementById('res-status');
            const elIdeal = document.getElementById('res-ideal');
            const elPesoMin = document.getElementById('res-peso-min');
            const elPesoMax = document.getElementById('res-peso-max');

            if (elImc) elImc.innerText = imc.toFixed(1);
            
            if (elClass) {
                elClass.innerText = classificacao;
                elClass.style.color = colorCode;
                elClass.style.backgroundColor = bgColorCode;
            }

            if (elStatus) elStatus.innerText = classificacao;
            if (elIdeal) elIdeal.innerText = `${idealMin.toFixed(1)} kg - ${idealMax.toFixed(1)} kg`;

            // Update Infographic Card
            const infoImc = document.getElementById('info-imc');
            const infoStatus = document.getElementById('info-status');
            if (infoImc) infoImc.innerText = imc.toFixed(1);
            if (infoStatus) infoStatus.innerText = classificacao;

            if (elPesoMin) elPesoMin.innerText = `${idealMin.toFixed(1)} kg`;
            if (elPesoMax) elPesoMax.innerText = `${idealMax.toFixed(1)} kg`;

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
