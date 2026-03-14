/**
 * calculadora-gordura.js - Protocolo Jackson & Pollock (7 Dobras)
 */

const BodyFatApp = {
    init() {
        this.form = document.getElementById('gordura-form');
        this.resultArea = document.getElementById('result-area');
        this.btnSave = document.getElementById('btn-save');
        this.checkContext();
        this.setupEvents();
    },

    checkContext() {
        const urlParams = new URLSearchParams(window.location.search);
        const source = urlParams.get('source');
        const nomeParam = urlParams.get('nome');

        this.isHubSource = (source === 'hub');
        
        if (nomeParam) {
            document.getElementById('paciente-nome').value = decodeURIComponent(nomeParam);
        }

        // Novos parâmetros de biometria vindos do perfil
        const pesoParam = urlParams.get('peso');
        const alturaParam = urlParams.get('altura');
        
        if (pesoParam) document.getElementById('peso').value = pesoParam;
        if (alturaParam) {
            const h = parseFloat(alturaParam);
            document.getElementById('altura').value = h < 3 ? (h * 100).toFixed(0) : h;
        }

        if (this.isHubSource) {
            document.querySelector('.gordura-header p').innerText = "Ferramenta de Cálculo Rápido (Protocolo 7 Dobras)";
            document.getElementById('btn-voltar').href = "calculadoras.html";
        }
    },

    setupEvents() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.executarCalculo();
        });

        this.btnSave.addEventListener('click', () => {
            this.executarSalvamento();
        });
    },

    executarCalculo() {
        const peso = parseFloat(document.getElementById('peso').value);
        const idade = parseInt(document.getElementById('idade').value);
        const sexo = document.getElementById('sexo').value;
        const nome = document.getElementById('paciente-nome').value;
        
        const dobrasIds = ['peito', 'axilar', 'triceps', 'subescapular', 'abdomen', 'suprailica', 'coxa'];
        const dobras = {};
        let soma = 0;
        
        for (const id of dobrasIds) {
            const val = parseFloat(document.getElementById(id).value) || 0;
            dobras[id] = val;
            soma += val;
        }

        if (this.validate(peso, idade, sexo, soma)) {
            const results = calcularGordura(soma, idade, sexo, peso);
            this.displayResults(nome, results);
        }
    },

    validate(peso, idade, sexo, soma) {
        let isValid = true;
        document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');

        if (!peso || peso <= 0) {
            document.getElementById('error-peso').style.display = 'block';
            isValid = false;
        }
        if (!idade || idade <= 0) {
            document.getElementById('error-idade').style.display = 'block';
            isValid = false;
        }
        if (!sexo) {
            document.getElementById('error-sexo').style.display = 'block';
            isValid = false;
        }
        if (soma <= 0) {
            alert("A soma das dobras deve ser maior que zero.");
            isValid = false;
        }

        return isValid;
    },

    displayResults(nome, res) {
        document.getElementById('result-percent').innerHTML = `${res.percentualGordura}<span class="result-unit">%</span>`;
        document.getElementById('result-class').innerText = res.classificacao;
        document.getElementById('result-soma').innerText = `${res.somaDobras} mm`;
        document.getElementById('result-bd').innerText = res.densidadeCorporal;
        document.getElementById('result-kg-gorda').innerText = `${res.massaGorda} kg`;
        document.getElementById('result-kg-magra').innerText = `${res.massaMagra} kg`;

        const classEl = document.getElementById('result-class');
        if (res.classificacao.includes("Excelente") || res.classificacao.includes("Bom")) {
            classEl.style.color = "#27ae60";
        } else if (res.classificacao.includes("Sobrepeso")) {
            classEl.style.color = "#e67e22";
        } else {
            classEl.style.color = "#c0392b";
        }

        const obs = `Avaliação de <strong>${nome}</strong> concluída. O percentual de gordura de <strong>${res.percentualGordura}%</strong> representa <strong>${res.massaGorda}kg</strong> de gordura e <strong>${res.massaMagra}kg</strong> de massa magra. Classificação: <strong>${res.classificacao}</strong>.`;
        
        document.getElementById('result-obs').innerHTML = obs;
        this.resultArea.style.display = 'block';
        
        if (!this.isHubSource) {
            this.btnSave.style.display = 'flex';
        }

        this.resultArea.scrollIntoView({ behavior: 'smooth' });
    },

    executarSalvamento() {
        const peso = parseFloat(document.getElementById('peso').value);
        const idade = parseInt(document.getElementById('idade').value);
        const sexo = document.getElementById('sexo').value;
        const dobrasIds = ['peito', 'axilar', 'triceps', 'subescapular', 'abdomen', 'suprailica', 'coxa'];
        const valoresDobras = {};
        let soma = 0;
        for (const id of dobrasIds) {
            const val = parseFloat(document.getElementById(id).value) || 0;
            valoresDobras[id] = val;
            soma += val;
        }
        
        const res = calcularGordura(soma, idade, sexo, peso);
        
        // Simulação de ID do paciente vindo do sistema
        const pacienteID = "paciente_001"; 
        salvarGordura(pacienteID, res);
    }
};

/**
 * Função exigida pelo usuário: Protocolo Jackson & Pollock + Siri
 * Retorna objeto com chaves específicas solicitadas
 */
function calcularGordura(somaDobras, idade, sexo, peso) {
    let dc = 0; 
    if (sexo === 'masculino') {
        dc = 1.112 - (0.00043499 * somaDobras) + (0.00000055 * (somaDobras * somaDobras)) - (0.00028826 * idade);
    } else {
        dc = 1.097 - (0.00046971 * somaDobras) + (0.00000056 * (somaDobras * somaDobras)) - (0.00012828 * idade);
    }

    const percentGordura = ((4.95 / dc) - 4.5) * 100;
    const kgGordura = (peso * percentGordura) / 100;
    const kgMagra = peso - kgGordura;

    return {
        percentualGordura: percentGordura.toFixed(1),
        massaGorda: kgGordura.toFixed(1),
        massaMagra: kgMagra.toFixed(1),
        somaDobras: somaDobras.toFixed(1),
        densidadeCorporal: dc.toFixed(4),
        idade: idade,
        sexo: sexo,
        classificacao: getClassificacao(percentGordura, sexo)
    };
}

function getClassificacao(percent, sexo) {
    if (sexo === 'masculino') {
        if (percent < 6) return "Risco (Baixo)";
        if (percent < 14) return "Atleta / Excelente";
        if (percent < 20) return "Normal / Bom";
        if (percent < 25) return "Sobrepeso / Médio";
        return "Obesidade / Alto";
    } else {
        if (percent < 12) return "Risco (Baixo)";
        if (percent < 20) return "Atleta / Excelente";
        if (percent < 27) return "Normal / Bom";
        if (percent < 32) return "Sobrepeso / Médio";
        return "Obesidade / Alto";
    }
}

/**
 * Função exigida pelo usuário: Salvar Gordura
 * Persistência simulada via localStorage para integração com o perfil
 */
function salvarGordura(pacienteID, resultados) {
    console.log("Enviando para o banco de dados:", resultados);
    
    // Persistência simulada
    localStorage.setItem(`composição_${pacienteID}`, JSON.stringify({
        ...resultados,
        data: new Date().toLocaleDateString('pt-BR')
    }));

    alert("Resultados de % Gordura salvos no perfil do paciente!");
}

document.addEventListener('DOMContentLoaded', () => BodyFatApp.init());
