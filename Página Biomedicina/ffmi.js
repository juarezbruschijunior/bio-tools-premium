function calcularFFMI() {
    const peso = parseFloat(document.getElementById('peso').value);
    const gordura = parseFloat(document.getElementById('gordura').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const sexo = document.querySelector('input[name="sexo"]:checked').value;
    const resultArea = document.getElementById('resultado-ffmi');
    const ffmiVal = document.getElementById('ffmi-val');
    const ffmiDesc = document.getElementById('ffmi-desc');

    // Validações
    if (!peso || peso <= 0) {
        alert("Por favor, insira um peso válido.");
        return;
    }
    if (!gordura || gordura < 3 || gordura > 60) {
        alert("O percentual de gordura deve estar entre 3% e 60%.");
        return;
    }
    if (!altura || altura < 1.0) {
        alert("A altura deve ser informada em metros (ex: 1.75).");
        return;
    }

    const massaMagra = peso * (1 - (gordura / 100));
    const ffmi = massaMagra / (altura * altura);

    ffmiVal.innerText = ffmi.toFixed(1);

    let interpretacao = "";
    
    if (sexo === 'masculino') {
        if (ffmi < 18) interpretacao = "Desenvolvimento muscular abaixo da média.";
        else if (ffmi < 20) interpretacao = "Desenvolvimento muscular médio.";
        else if (ffmi < 22) interpretacao = "Desenvolvimento muscular acima da média.";
        else if (ffmi <= 25) interpretacao = "Excelente desenvolvimento (Limite Natural alto).";
        else interpretacao = "Nível de elite/excepcional (Geralmente acima do limite genético natural).";
    } else {
        // Thresholds common for females in scientific literature are lower
        if (ffmi < 14) interpretacao = "Desenvolvimento muscular abaixo da média.";
        else if (ffmi < 17) interpretacao = "Desenvolvimento muscular médio.";
        else if (ffmi < 20) interpretacao = "Desenvolvimento muscular acima da média.";
        else if (ffmi <= 22) interpretacao = "Excelente desenvolvimento (Limite Natural feminino alto).";
        else interpretacao = "Nível de elite/excepcional (Geralmente acima do limite genético natural feminino).";
    }

    ffmiDesc.innerText = interpretacao;
    resultArea.classList.remove('hidden');
    
    window.scrollTo({
        top: resultArea.offsetTop - 100,
        behavior: 'smooth'
    });
}
