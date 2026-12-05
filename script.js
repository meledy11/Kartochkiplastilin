document.addEventListener('DOMContentLoaded', () => {
    const hotspots = document.querySelectorAll('.hotspot');
    const infoPanel = document.getElementById('infoPanel');
    const displayChar = document.getElementById('displayChar');
    const displayPy = document.getElementById('displayPy');
    const displayMeaning = document.getElementById('displayMeaning');

    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', (e) => {
            // Данные из HTML
            const char = hotspot.getAttribute('data-char');
            const py = hotspot.getAttribute('data-py');
            const meaning = hotspot.getAttribute('data-meaning');

            // Обновляем панель
            displayChar.textContent = char;
            displayPy.textContent = py;
            displayMeaning.textContent = meaning;

            // Анимация панели
            infoPanel.classList.add('active');
            clearTimeout(window.panelTimeout);
            window.panelTimeout = setTimeout(() => {
                infoPanel.classList.remove('active');
            }, 2000);

            // Показываем пальчик 👉
            showPointer(e);
        });
    });

    function showPointer(e) {
        const emoji = document.createElement('div');
        emoji.classList.add('tap-emoji');
        emoji.textContent = '👉';

        // Координаты касания/клика
        let x, y;
        if (e.touches && e.touches.length > 0) {
            x = e.touches[0].clientX;
            y = e.touches[0].clientY;
        } else {
            x = e.clientX;
            y = e.clientY;
        }

        emoji.style.left = x + 'px';
        emoji.style.top = y + 'px';

        document.body.appendChild(emoji);

        // Удаляем через 0.6 сек
        setTimeout(() => {
            emoji.remove();
        }, 600);
    }
});
