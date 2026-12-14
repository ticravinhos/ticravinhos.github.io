// ==UserScript==
// @name         Autocompletar Profissionais de Saúde
// @namespace    http://tampermonkey.net
// @version      1.0.2
// @description  Mostra lista suspensa ao digitar em txNumCR e preenche Conselho, Número e UF
// @author       Eduardo Henck Marturano
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // LISTA DE PROFISSIONAIS: ["nome_do_medico", "numero_conselho", 123456, "UF"]
    const profissionais = [
        ["ALEXANDRE VALIM", "CRM", 138567, "SP"],
        ["ANDRE DI LORETO PERON", "CRM", 212754, "SP"],
        ["ANELISE DO NASCIMENTO AGNES", "CRM", 211882, "SP"],
        ["CELSO SOUZA DE PAULA", "CRM", 60156, "SP"],
        ["CESAR RICARDO SOARES MEDEIROS", "CRM", 113635, "SP"],
        ["MARIA CRISTINA SANTOS DE CARVALHO", "CRM", 237171, "SP"],
        ["DANIELA MALZONE LOTT", "CRM", 110553, "SP"],
        ["DANIELA MICHELAZZO", "CRM", 91577, "SP"],
        ["ELIENE MENEZES", "CRM", 95953, "SP"],
        ["EDSON NICOLINI", "CRM", 76861, "SP"],
        ["FABIANA CARDOSO PARO", "CRM", 82204, "SP"],
        ["GRASIELA SOLETTI FACCIULO", "CRM", 143624, "SP"],
        ["GUSTAVO HERRERA", "CRM", 77187, "SP"],
        ["JARBAS GAROTTI FILHO", "CRM", 41615, "SP"],
        ["MARCELO RIERA", "CRM", 103809, "SP"],
        ["MARIANNA LORENZO RAMOS", "CRM", 168775, "SP"],
        ["NELSON CAVALHEIRO GARAVAZZO", "CRM", 37247, "SP"],
        ["PRISCILA RONCATO PAIVA", "CRM", 178096, "SP"],
        ["SERGIO HENRIQUE PIRES OKANO", "CRM", 157127, "SP"],
        ["THIAGO JOSE ANGELINO", "CRM", 129438, "SP"],
        ["MARCIO CONRADO SACARDO", "CRO", 44723, "SP"],
        ["MICHELLE FRIZO", "CRO", 86108, "SP"],
        ["ANDRESSA CARLA CORNELIAN", "COREN", 88844, "SP"],
        ["ANA PAULA LEGRAMANTI RAVAZZI", "COREN", 355040, "SP"],
        ["CASSIA ZANOTTI DE SOUZA", "COREN", 397440, "SP"],
        ["FRANCELINE DANIELLE CANTARIM", "COREN", 93998, "SP"],
        ["LUCIANA BATISTA", "COREN", 181069, "SP"],
        ["PAULA VITOR BUOSI", "COREN", 469170, "SP"],
        ["CAROLINE MARIA DE LIMA VERZA", "CRM", 288265, "SP"],
        ["VERENA BORGHINI PAZUELLO", "CRM", 143199, "SP"],
        ["HUGO FERREIRA SELEGATTO", "CRM", 228821, "SP"],
        ["DEBORA AIESHA LEITE CANTELLI", "CRM", 190316, "SP"],
        ["ELENITA ZANON DA SILVA", "COREN", 90124, "SP"],
        ["FERNANDA JULIANO DE LIMA", "COREN", 496982, "SP"],
        ["NATHALIA FAHL CICOTTI FISCHER", "CRM", 242298, "SP"],
        ["PAMELA MARINO DANTONIO ", "CRM", 146064, "SP"],
        ["MIRELA MIRANDA GOMES RODRIGUES", "CRO", 58169, "SP"],
        ["RENATA COSTA DE MORAIS ", "CRO", 106769 , "SP"],
        ["MARILANE RESENDE MESSIAS", "CRM", 69111, "SP"]
    ];

    let dropdown = null;

    function criarDropdown() {
        dropdown = document.createElement('div');
        dropdown.style.cssText = `
            position: absolute;
            z-index: 999999;
            background: #ffffff;
            border: 1px solid #ccc;
            border-radius: 4px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.15);
            max-height: 200px;
            overflow-y: auto;
            font-family: sans-serif;
            font-size: 13px;
            display: none;
        `;
        document.body.appendChild(dropdown);
    }

    function mostrarSugestoes(input) {
        const termo = input.value.toLowerCase().trim();
        if (!termo) {
            dropdown.style.display = 'none';
            return;
        }

        // Filtra pelo nome do profissional OU pelo número do conselho
        const filtrados = profissionais.filter(item => {
            const nome = String(item[0]).toLowerCase();
            const numero = String(item[2]).toLowerCase();
            return nome.includes(termo) || numero.includes(termo);
        });

        if (filtrados.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        dropdown.innerHTML = '';
        filtrados.forEach(item => {
            const [nome, conselho, numero, uf] = item;
            const opcao = document.createElement('div');
            opcao.textContent = `${nome} → [${conselho} ${numero}/${uf}]`;
            opcao.style.cssText = 'padding: 6px 10px; cursor: pointer; border-bottom: 1px solid #eee; color: #222;';
            opcao.onmouseover = () => opcao.style.background = '#e8f0fe';
            opcao.onmouseout = () => opcao.style.background = '#ffffff';
            opcao.onmousedown = (e) => {
                e.preventDefault();
                preencherFormulario(item);
                dropdown.style.display = 'none';
            };
            dropdown.appendChild(opcao);
        });

        const rect = input.getBoundingClientRect();
        dropdown.style.left = (rect.left + window.scrollX) + 'px';
        dropdown.style.top = (rect.bottom + window.scrollY) + 'px';
        dropdown.style.width = Math.max(rect.width, 300) + 'px';
        dropdown.style.display = 'block';
    }

    function definirValorElemento(el, valor) {
        if (!el) return;
        const valorStr = String(valor);

        if (el.tagName === 'SELECT') {
            // Tenta selecionar pelo value exato ou pelo texto visível da opção
            const opcaoEncontrada = Array.from(el.options).find(opt =>
                opt.value.trim().toUpperCase() === valorStr.trim().toUpperCase() ||
                opt.text.trim().toUpperCase() === valorStr.trim().toUpperCase()
            );
            if (opcaoEncontrada) {
                el.value = opcaoEncontrada.value;
            } else {
                el.value = valorStr;
            }
        } else {
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
            if (nativeInputValueSetter) {
                nativeInputValueSetter.call(el, valorStr);
            } else {
                el.value = valorStr;
            }
        }

        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function preencherFormulario(item) {
        const [, conselho, numero, uf] = item;

        const campoConselho = document.getElementById('ddDocProf');
        const campoNumero = document.getElementById('txNumCR');
        const campoUF = document.getElementById('DdUF');
        const campoObs = document.getElementById('ttxtObs');

        definirValorElemento(campoConselho, conselho);
        definirValorElemento(campoNumero, numero);
        definirValorElemento(campoUF, uf);

        // Coloca o foco no campo ttxtObs após o preenchimento
        if (campoObs) {
            setTimeout(() => campoObs.focus(), 50);
        }
    }

    criarDropdown();

    document.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'txNumCR') {
            mostrarSugestoes(e.target);
        }
    });

    document.addEventListener('focusout', () => {
        setTimeout(() => { if (dropdown) dropdown.style.display = 'none'; }, 150);
    });
})();
