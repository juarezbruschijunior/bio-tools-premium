/**
 * calculadoras.js - Hub de Ferramentas BioTools
 * Placeholders para futuras integrações de lógica.
 */

const HubCalculadoras = {
    init() {
        this.setupInteractions();
        console.log("Hub de Calculadoras Inicializado.");
    },

    setupInteractions() {
        const cards = document.querySelectorAll('.calc-card-premium');
        
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Se o card (ou seu pai imediato for um link), não interferir
                if (card.tagName === 'A' || card.closest('a')) return;

                const titulo = card.querySelector('h3').innerText;
                this.abrirCalculadora(titulo);
            });
        });
    },

    abrirCalculadora(nome) {
        // Futura lógica de roteamento ou abertura de modais
        alert(`A ferramenta "${nome}" será carregada em breve.`);
    }
};

document.addEventListener('DOMContentLoaded', () => HubCalculadoras.init());
