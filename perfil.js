/**
 * perfil.js - Gerenciamento do Perfil Individual do Paciente
 * Consolidando métricas e evoluções BioTools.
 */

const PerfilApp = {
    init() {
        this.setupEventListeners();
        this.carregarDadosIniciais("paciente_001");
        this.loadChartsPlaceholder();
        console.log("Perfil do Paciente BioTools carregado.");
    },

    setupEventListeners() {
        // Botão de Salvar Biometria (Peso/Altura) no Dashboard
        const btnSalvar = document.getElementById('btn-salvar-biometria');
        if (btnSalvar) {
            btnSalvar.addEventListener('click', () => {
                this.salvarPesoAltura("paciente_001");
            });
        }

        const btnExport = document.querySelector('.btn-export');
        if (btnExport) {
            btnExport.addEventListener('click', () => {
                alert("Gerando prontuário eletrônico em PDF... Aguarde um momento.");
            });
        }
    },

    carregarDadosIniciais(pacienteID) {
        const bioSalva = localStorage.getItem(`biometria_${pacienteID}`);
        if (bioSalva) {
            const bio = JSON.parse(bioSalva);
            document.getElementById('pesoPaciente').value = bio.peso;
            document.getElementById('alturaPaciente').value = bio.altura;
            document.getElementById('last-update-tag').innerText = `Atualizado: ${bio.data}`;
            this.executarSincronizacao(bio.peso, bio.altura, pacienteID);
        } else {
            // Valores padrão iniciais
            this.executarSincronizacao(82, 1.80, pacienteID);
        }
    },

    salvarPesoAltura(pacienteID) {
        const peso = parseFloat(document.getElementById('pesoPaciente').value);
        const altura = parseFloat(document.getElementById('alturaPaciente').value);

        if (peso > 0 && altura > 0) {
            const agora = new Date();
            const timestamp = `${agora.toLocaleDateString('pt-BR')} às ${agora.getHours()}:${agora.getMinutes().toString().padStart(2, '0')}`;
            
            localStorage.setItem(`biometria_${pacienteID}`, JSON.stringify({ peso, altura, data: timestamp }));
            this.executarSincronizacao(peso, altura, pacienteID);
            
            document.getElementById('last-update-tag').innerText = `Atualizado: ${timestamp}`;
            this.atualizarGraficos(peso);
            
            alert("Dados salvos e métricas recalculadas com sucesso!");
        } else {
            alert("Por favor, insira valores válidos para peso e altura.");
        }
    },

    executarSincronizacao(peso, altura, pacienteID) {
        const idade = 32; 
        const sexo = "masculino";

        // 1. IMC
        const imc = (peso / (altura * altura)).toFixed(1);
        this.atualizarUIIMC(imc);

        // 2. Composição Corporal
        const compSalva = localStorage.getItem(`composição_${pacienteID}`);
        if (compSalva) {
            const comp = JSON.parse(compSalva);
            const novosRes = this.calcularGordura(peso, idade, sexo, comp.somaDobras);
            
            const objFinal = {
                ...comp,
                ...novosRes,
                data: new Date().toLocaleDateString('pt-BR')
            };
            localStorage.setItem(`composição_${pacienteID}`, JSON.stringify(objFinal));
            this.atualizarUIComposicao(objFinal);
        }

        this.atualizarLinksCalculadoras(peso, altura);
    },

    atualizarUIIMC(imc) {
        const valEl = document.getElementById('profile-imc-value');
        const badgeEl = document.getElementById('profile-imc-status');
        if (!valEl) return;

        valEl.innerText = imc;
        
        let status = "Normal";
        let classe = "status-normal";

        if (imc < 18.5) { status = "Abaixo"; classe = "status-alerta"; }
        else if (imc >= 25 && imc < 30) { status = "Sobrepeso"; classe = "status-alerta"; }
        else if (imc >= 30) { status = "Obesidade"; classe = "status-critico"; }

        badgeEl.innerText = status;
        badgeEl.className = `status-badge ${classe}`;
    },

    calcularGordura(peso, idade, sexo, somaDobras) {
        let dc = 0;
        const soma = parseFloat(somaDobras);
        if (sexo === 'masculino') {
            dc = 1.112 - (0.00043499 * soma) + (0.00000055 * (soma * soma)) - (0.00028826 * idade);
        } else {
            dc = 1.097 - (0.00046971 * soma) + (0.00000056 * (soma * soma)) - (0.00012828 * idade);
        }
        const percent = ((4.95 / dc) - 4.5) * 100;
        const mg = ((peso * percent) / 100).toFixed(1);
        const mm = (peso - mg).toFixed(1);

        return {
            percentualGordura: percent.toFixed(1),
            massaGorda: mg,
            massaMagra: mm,
            classificacao: this.getClassificacaoGordura(percent, sexo)
        };
    },

    getClassificacaoGordura(percent, sexo) {
        if (sexo === 'masculino') {
            if (percent < 14) return "Excelente";
            if (percent < 20) return "Bom";
            return "Risco";
        }
        if (percent < 20) return "Excelente";
        if (percent < 27) return "Bom";
        return "Risco";
    },

    atualizarUIComposicao(res) {
        const elPercent = document.getElementById('profile-bf-percent');
        const elGorda = document.getElementById('profile-bf-kg-gorda');
        const elMagra = document.getElementById('profile-bf-kg-magra');
        const elStatus = document.getElementById('profile-bf-status');

        if (elPercent) elPercent.innerText = `${res.percentualGordura}%`;
        if (elGorda) elGorda.innerHTML = `${res.massaGorda} <small>kg</small>`;
        if (elMagra) elMagra.innerHTML = `${res.massaMagra} <small>kg</small>`;
        
        if (elStatus) {
            elStatus.innerText = res.classificacao;
            elStatus.className = `status-badge ${res.classificacao === 'Risco' ? 'status-critico' : 'status-normal'}`;
        }
    },

    atualizarGraficos(peso) {
        const chartBox = document.querySelector('.chart-placeholder');
        if (chartBox) {
            chartBox.innerHTML = `<ion-icon name="analytics-outline"></ion-icon><span>Gráfico de Evolução Atualizado (${peso}kg)</span>`;
        }
    },

    atualizarLinksCalculadoras(peso, altura) {
        const nome = "João da Silva";
        const linkIMC = document.querySelector('a[href*="calculadora-imc.html"]');
        if (linkIMC) linkIMC.href = `calculadora-imc.html?source=profile&nome=${encodeURIComponent(nome)}&peso=${peso}&altura=${altura}`;
        const linkGordura = document.querySelector('a[href*="calculadora-gordura.html"]');
        if (linkGordura) linkGordura.href = `calculadora-gordura.html?source=profile&nome=${encodeURIComponent(nome)}&peso=${peso}&altura=${altura}`;
    },

};

document.addEventListener('DOMContentLoaded', () => PerfilApp.init());
