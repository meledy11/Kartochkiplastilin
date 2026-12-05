// Ждем загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    const hotspots = document.querySelectorAll('.hotspot');
    const infoPanel = document.getElementById('infoPanel');
    const displayWord = document.getElementById('displayWord');
    const displayMeaning = document.getElementById('displayMeaning');

    // Для каждой кнопки добавляем обработчик клика
    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            // Получаем данные из атрибутов кнопки
            const word = hotspot.getAttribute('data-word');
            const meaning = hotspot.getAttribute('data-meaning');

            // Меняем текст в нижней панели
            displayWord.textContent = word;
            displayMeaning.textContent = meaning;

            // Добавляем класс для анимации подсветки
            infoPanel.classList.add('active');

            // Убираем подсветку через 1.5 секунды (по желанию)
            setTimeout(() => {
                infoPanel.classList.remove('active');
            }, 1500);
        });
    });
});
