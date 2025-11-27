// Script Anti-Clonagem
// Autor: brunno47

(function() {
    'use strict';

    // Desabilitar botão direito do mouse
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });

    // Desabilitar seleção de texto
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });

    // Desabilitar arrastar imagens
    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    });

    // Desabilitar cópia (Ctrl+C, Ctrl+A, etc.)
    document.addEventListener('keydown', function(e) {
        // Desabilitar F12 (DevTools)
        if (e.key === 'F12' || e.keyCode === 123) {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+Shift+I (DevTools)
        if (e.ctrlKey && e.shiftKey && e.key === 'I') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.key === 'J') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+Shift+C (Inspector)
        if (e.ctrlKey && e.shiftKey && e.key === 'C') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+U (Ver código fonte)
        if (e.ctrlKey && e.key === 'u') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+S (Salvar página)
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+A (Selecionar tudo)
        if (e.ctrlKey && e.key === 'a') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+C (Copiar)
        if (e.ctrlKey && e.key === 'c') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+V (Colar)
        if (e.ctrlKey && e.key === 'v') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+X (Cortar)
        if (e.ctrlKey && e.key === 'x') {
            e.preventDefault();
            return false;
        }

        // Desabilitar Ctrl+P (Imprimir)
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            return false;
        }
    });

    // Proteção contra DevTools (detecção de redimensionamento)
    let devtools = {
        open: false,
        orientation: null
    };

    const threshold = 160;

    setInterval(function() {
        if (window.outerHeight - window.innerHeight > threshold || 
            window.outerWidth - window.innerWidth > threshold) {
            if (!devtools.open) {
                devtools.open = true;
                // Aviso ou ação quando DevTools é aberto
                console.clear();
                console.log('%c⚠️ Acesso Negado ⚠️', 'color: red; font-size: 50px; font-weight: bold;');
                console.log('%cEste site está protegido contra clonagem.', 'color: red; font-size: 20px;');
            }
        } else {
            devtools.open = false;
        }
    }, 500);

    // Proteção contra cópia de texto
    document.addEventListener('copy', function(e) {
        e.clipboardData.setData('text/plain', '');
        e.preventDefault();
        return false;
    });

    // Proteção contra corte de texto
    document.addEventListener('cut', function(e) {
        e.clipboardData.setData('text/plain', '');
        e.preventDefault();
        return false;
    });

    // Adicionar marca d'água invisível
    const watermark = document.createElement('div');
    watermark.style.cssText = `
        position: fixed;
        bottom: 0;
        right: 0;
        opacity: 0.01;
        pointer-events: none;
        user-select: none;
        z-index: 9999;
        font-size: 8px;
        color: white;
        font-family: monospace;
    `;
    watermark.textContent = 'brunno47';
    document.body.appendChild(watermark);

    // Proteção adicional: desabilitar console
    const noop = function() {};
    const methods = ['log', 'debug', 'info', 'warn', 'error', 'assert', 'dir', 'dirxml', 'group', 'groupEnd', 'time', 'timeEnd', 'count', 'trace', 'profile', 'profileEnd'];
    
    let console = window.console || {};
    methods.forEach(function(method) {
        console[method] = noop;
    });

    // Aviso no console
    console.log('%c⚠️ Acesso Negado ⚠️', 'color: red; font-size: 50px; font-weight: bold;');
    console.log('%cEste site está protegido. Não tente clonar ou copiar o código.', 'color: red; font-size: 20px;');
})();

