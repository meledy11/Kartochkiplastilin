document.addEventListener('DOMContentLoaded', () => {
    const hotspots = document.querySelectorAll('.hotspot');
    const infoPanel = document.getElementById('infoPanel');
    
    const displayChar = document.getElementById('displayChar');
    const displayPy = document.getElementById('displayPy');
    const displayMeaning = document.getElementById('displayMeaning');

    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            // Получаем данные из невидимых кнопок в HTML
            const char = hotspot.getAttribute('data-char');
            const py = hotspot.getAttribute('data-py');
            const meaning = hotspot.getAttribute('data-meaning');

            // Подставляем их в нижнюю панель
            displayChar.textContent = char;
            displayPy.textContent = py;
            displayMeaning.textContent = meaning;

            // Включаем анимацию (подсветку) панели
            infoPanel.classList.add('active');

            // Отключаем анимацию через 2 секунды
            clearTimeout(window.panelTimeout);
            window.panelTimeout = setTimeout(() => {
                infoPanel.classList.remove('active');
            }, 2000);
        });
    });
});
