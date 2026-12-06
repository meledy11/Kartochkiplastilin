document.addEventListener('DOMContentLoaded', () => {
    const hotspots = document.querySelectorAll('.hotspot');
    const infoPanel = document.getElementById('infoPanel');
    
    const displayChar = document.getElementById('displayChar');
    const displayPy = document.getElementById('displayPy');
    const displayMeaning = document.getElementById('displayMeaning');
    const displayWords = document.getElementById('displayWords'); // Читаем элементы

    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', (e) => {
            // Берем данные из HTML
            const char = hotspot.getAttribute('data-char');
            const py = hotspot.getAttribute('data-py');
            const meaning = hotspot.getAttribute('data-meaning');
            const words = hotspot.getAttribute('data-words'); // Берем слова-примеры

            // Вставляем их в панель
            displayChar.textContent = char;
            displayPy.textContent = py;
            displayMeaning.textContent = meaning;
            displayWords.textContent = words || ''; // Вставляем слова (если нет - пусто)

            // Анимация панели
            infoPanel.classList.add('active');
            clearTimeout(window.panelTimeout);
            window.panelTimeout = setTimeout(() => {
                infoPanel.classList.remove('active');
            }, 2000);

            // Показываем пальчик
            showPointer(e);
        });
    });

    // Функция для пальчика
    function showPointer(e) {
        const emoji = document.createElement('div');
        emoji.classList.add('tap-emoji');
        emoji.textContent = '👉';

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

        setTimeout(() => { emoji.remove(); }, 600);
    }
});
