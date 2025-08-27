// games.js
document.addEventListener('DOMContentLoaded', function() {
    const searchBar = document.getElementById('searchBar');
    const sortButton = document.getElementById('sortButton');
    const sortOptions = document.getElementById('sortOptions');
    const sortPopularButton = document.getElementById('sortPopular');
    const sortAlphabeticalButton = document.getElementById('sortAlphabetical');
    const gamesContainer = document.getElementById('games');
    
    // השתמש ב-querySelectorAll כדי לבחור את כל המשחקים
    const games = Array.from(gamesContainer.querySelectorAll('.game'));

    searchBar.addEventListener('input', function() {
        const searchTerm = searchBar.value.toLowerCase();

        games.forEach(game => {
            const label = game.querySelector('.label').textContent.toLowerCase();
            game.style.display = label.includes(searchTerm) ? 'block' : 'none';
        });
    });

    sortButton.addEventListener('click', function() {
        sortOptions.style.display = sortOptions.style.display === 'none' ? 'block' : 'none';
    });

    sortAlphabeticalButton.addEventListener('click', function() {
        // מיון לפי סדר אלפביתי של השם
        games.sort((a, b) => {
            const labelA = a.querySelector('.label').textContent.trim().toLowerCase();
            const labelB = b.querySelector('.label').textContent.trim().toLowerCase();
            return labelA.localeCompare(labelB);
        });

        // הוסף את המשחקים הממוינים חזרה ל-DOM
        games.forEach(game => gamesContainer.appendChild(game));

        // הסתר את אפשרויות המיון לאחר הבחירה
        sortOptions.style.display = 'none';

        // השתמש ב-CSS כדי לסדר את התמונות בתצורה של 3 שורות עם מרכז המסך
        gamesContainer.style.display = 'flex';
        gamesContainer.style.flexWrap = 'wrap';
        gamesContainer.style.justifyContent = 'center';
    });

    sortPopularButton.addEventListener('click', function() {
        // חזרה לתצורה של 3 תמונות בכל שורה ללא מיון
        location.reload(); // מחזיר את התמונות לסדרם המקורי

        // הסתר את אפשרויות המיון לאחר הבחירה
        sortOptions.style.display = 'none';

        // השתמש ב-CSS כדי לסדר את התמונות בתצורה של 3 שורות עם מרכז המסך
        gamesContainer.style.display = 'flex';
        gamesContainer.style.flexWrap = 'wrap';
        gamesContainer.style.justifyContent = 'center';
    });
});
