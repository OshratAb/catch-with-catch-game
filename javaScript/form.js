document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // מונע מהטופס להישלח

    const username = document.getElementById('username').value;
    const code = document.getElementById('code').value;
    const messageDiv = document.getElementById('message');

    // בודק אם המשתמש כבר קיים
    const existingUser = localStorage.getItem(username);

    if (existingUser) {
        // אם המשתמש קיים, מציג קישור לדף המשחק
        messageDiv.innerHTML = `<p>שמחים שחזרת אלינו , ${username}! <br> <a href="play.html">לחץ כאן כדי להתחיל לשחק.</a></p>`;
    } else {
        // אם המשתמש לא קיים, שומר את הנתונים
        localStorage.setItem(username, code);
        messageDiv.innerHTML = `<p>ברוך הבא, ${username}! נרשמת בהצלחה.<br> <a href="play.html">לחץ כאן כדי להתחיל לשחק.</a></p>`;
    }

    // מנקה את השדות
    document.getElementById('registrationForm').reset();
});