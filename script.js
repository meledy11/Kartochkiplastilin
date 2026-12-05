document.addEventListener('DOMContentLoaded', () => {
    const hotspots = document.querySelectorAll('.hotspot');
    const infoPanel = document.getElementById('infoPanel');
    const displayChar = document.getElementById('displayChar');
    const displayPy = document.getElementById('displayPy');
    const displayMeaning = document.getElementById('displayMeaning');

    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', (e) => {
            const char = hotspot.getAttribute('data-char');
            const py = hotspot.getAttribute('data-py');
            const meaning = hotspot.getAttribute('data-meaning');

            // Обновляем нижнюю панель
            displayChar.textContent = char;
            displayPy.textContent = py;
            displayMeaning.textContent = meaning;

            // Анимация нижней панели
            infoPanel.classList.add('active');
            clearTimeout(window.panelTimeout);
            window.panelTimeout = setTimeout(() => {
                infoPanel.classList.remove('active');
            }, 2000);

            // Вызов функции появления пальчика 👆
            showPointer(e);
        });
    });

    function showPointer(e) {
        const emoji = document.createElement('div');
        emoji.classList.add('tap-emoji');
        emoji.textContent = '👆'; // Сам смайлик

        // Получаем координаты касания/клика
        let x, y;
        if (e.touches && e.touches.length > 0) {
            x = e.touches[0].clientX;
            y = e.touches[0].clientY;
        } else {
            x = e.clientX;
            y = e.clientY;
        }

        // Ставим эмодзи ровно туда, куда нажали
        emoji.style.left = x + 'px';
        emoji.style.top = y + 'px';

        document.body.appendChild(emoji);

        // Удаляем эмодзи через 0.6 секунды (когда закончится анимация)
        setTimeout(() => {
            emoji.remove();
        }, 600);
    }
});
