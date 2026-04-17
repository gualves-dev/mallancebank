function move(element, sectionId, color) {
            const marker = document.getElementById('marker');
            const items = document.querySelectorAll('.nav-item');
            
            // CÁLCULO MÁGICO DE CENTRALIZAÇÃO
            // Pega a posição do item clicado e ajusta para o centro da bolinha
            const x = element.offsetLeft + (element.offsetWidth / 2) - (marker.offsetWidth / 2);
            marker.style.left = x + "px";

            // Ativa o ícone
            items.forEach(item => item.classList.remove('active'));
            element.classList.add('active');

            // Muda cor global (glow e ícone)
            document.documentElement.style.setProperty('--accent', color);

            // Troca de seção
            document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');

            if (navigator.vibrate) navigator.vibrate(10);
        }

        // Garante que comece centralizado no ícone da Home
        window.onload = () => {
            const homeTab = document.getElementById('default-tab');
            move(homeTab, 'inicio', '#ffffff');
        };


        