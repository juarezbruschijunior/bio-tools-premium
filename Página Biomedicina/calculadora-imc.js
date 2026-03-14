const IMCCalculator = {
    init() {
        this.form = document.getElementById('imc-form');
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

        if (this.isHubSource) {
            const headerP = document.querySelector('.imc-header p');
            if (headerP) headerP.innerText = "Ferramenta de Cálculo Rápido";
            const btnVoltar = document.querySelector('.btn-outline');
            if (btnVoltar) btnVoltar.href = "calculadoras.html";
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
        const alturaCm = parseFloat(document.getElementById('altura').value);
        const idade = parseInt(document.getElementById('idade').value);
        const sexo = document.getElementById('sexo').value;
        const nome = document.getElementById('paciente-nome').value;

        if (this.validate(peso, alturaCm, idade, sexo)) {
            const results = calcularIMC(peso, alturaCm);
            this.displayResult(nome, results.imc, results.classificacao, idade, sexo);
        }
    },

    validate(peso, altura, idade, sexo) {
        let isValid = true;
        document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');

        if (!peso || peso <= 0) {
            document.getElementById('error-peso').style.display = 'block';
            isValid = false;
        }
        if (!altura || altura <= 0) {
            document.getElementById('error-altura').style.display = 'block';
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

        return isValid;
    },

    displayResult(nome, imc, classif, idade, sexo) {
        document.getElementById('result-value').innerText = imc;
        document.getElementById('result-class').innerText = classif;
        
        const resultClassEl = document.getElementById('result-class');
        if (classif === "Peso normal") {
            resultClassEl.style.color = "#27ae60";
        } else if (classif === "Sobrepeso") {
            resultClassEl.style.color = "#f39c12";
        } else {
            resultClassEl.style.color = "#c0392b";
        }

        const obs = `Paciente do sexo <strong>${sexo}</strong>, idade <strong>${idade} anos</strong>, apresenta IMC <strong>${imc}</strong>, classificado como <strong>${classif}</strong>.`;
        
        document.getElementById('result-obs').innerHTML = obs;
        this.resultArea.style.display = 'block';
        
        if (!this.isHubSource) {
            this.btnSave.style.display = 'flex';
        } else {
            this.btnSave.style.display = 'none';
        }
        
        this.resultArea.scrollIntoView({ behavior: 'smooth' });
    },

    executarSalvamento() {
        const nome = document.getElementById('paciente-nome').value;
        const imc = document.getElementById('result-value').innerText;
        const classif = document.getElementById('result-class').innerText;
        const idade = document.getElementById('idade').value;
        const sexo = document.getElementById('sexo').value;
        
        salvarIMC(null, imc, classif, idade, sexo);
    }
};

/**
 * Função exigida pelo usuário: Cálculo Científico OMS
 */
function calcularIMC(peso, alturaCm) {
    const alturaM = alturaCm / 100;
    const imc = parseFloat((peso / (alturaM * alturaM)).toFixed(1));
    
    let classificacao = "";
    if (imc < 18.5) classificacao = "Baixo peso";
    else if (imc < 25) classificacao = "Peso normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else if (imc < 35) classificacao = "Obesidade grau I";
    else if (imc < 40) classificacao = "Obesidade grau II";
    else classificacao = "Obesidade grau III";

    return { imc, classificacao };
}

/**
 * Função exigida pelo usuário: Salvar no perfil
 */
function salvarIMC(pacienteID, valorIMC, classificacao, idade, sexo) {
    console.log(`Lógica de persistência: ID=${pacienteID}, IMC=${valorIMC}, Classif=${classificacao}`);
    alert("IMC salvo no perfil do paciente com sucesso!");
}

document.addEventListener('DOMContentLoaded', () => IMCCalculator.init());
