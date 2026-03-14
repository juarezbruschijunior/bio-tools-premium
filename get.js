function calcularGET() {
    const tmb = parseFloat(document.getElementById('tmb').value);
    const atividade = parseFloat(document.getElementById('atividade').value);
    const resultArea = document.getElementById('resultado-get');
    const getVal = document.getElementById('get-val');
    const getDesc = document.getElementById('get-desc');

    if (!tmb || tmb <= 0) {
        alert("Por favor, insira um valor de TMB válido.");
        return;
    }

    const get = tmb * atividade;
    
    getVal.innerHTML = `${Math.round(get)} <small>kcal/dia</small>`;
    
    let interpretacao = "";
    if (atividade <= 1.2) interpretacao = "Seu gasto é baixo devido ao sedentarismo.";
    else if (atividade <= 1.375) interpretacao = "Nível de manutenção para atividades leves.";
    else if (atividade <= 1.55) interpretacao = "Gasto energético moderado, ideal para quem treina regularmente.";
    else interpretacao = "Gasto energético elevado. Foco em reposição calórica adequada.";

    getDesc.innerText = interpretacao;
    resultArea.classList.remove('hidden');
    
    window.scrollTo({
        top: resultArea.offsetTop - 100,
        behavior: 'smooth'
    });
}
