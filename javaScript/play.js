/*מיקומים*/

/*מיקום מכשולים*/
const objects = []; //מערך אובייקטים עבור המכשולים


//פונקציה שמוסיפה מכשול למערך
function addObject(x, y, width, height) {
    objects.push({ x, y, width, height });
}


function createTree(x, y) {
    const tree = document.createElement('img');//מוסיף את התמונה
    tree.src = '../images/flowerTree.PNG';//ניתוב עבור הוספת התמונה
    tree.className = 'tree';//הוספת קלאס לתמונה
    tree.style.position = 'absolute';//הגדת התמונה שתגלל עם המסך
    tree.style.left = `${x}px`;//מיקום התמונה מצד שמאל
    tree.style.top = `${y}px`;//מיקום התמונה מלמעלה
    document.body.appendChild(tree);//BODY הוספת התמונה ל

    addObject(x, y, tree.offsetWidth, tree.offsetHeight);
}

createTree(10, 10);
createTree(200, 100);
createTree(400, 150);
createTree(1155, 400);
createTree(100, 225);
createTree(50, 400);
createTree(300, 400);
createTree(1100, 200);
createTree(0, 700);
createTree(200, 600);

function createVerySmallDynami(x, y, dynami) {
    const tree = document.createElement('img'); 
    tree.src = dynami;  
    tree.className = 'verySmallDynami';
    tree.style.position = 'absolute';  
    tree.style.left = `${x}px`; 
    tree.style.top = `${y}px`;  
    document.body.appendChild(tree);  

    addObject(x, y,tree.offsetWidth , tree.offsetHeight);
}
createVerySmallDynami(800, 500, '../images/turtle.PNG');
createVerySmallDynami(600, 490, '../images/treeTrunk.PNG');

function createOppositeSizeSmallDynami(x, y, dynami) {
    const tree = document.createElement('img'); 
    tree.src = dynami;  
    tree.className = 'oppositeSizeSmallDynami';
    tree.style.position = 'absolute';  
    tree.style.left = `${x}px`; 
    tree.style.top = `${y}px`;  
    document.body.appendChild(tree);  

    addObject(x, y,tree.offsetWidth , tree.offsetHeight);
}
createOppositeSizeSmallDynami(840, 880, '../images/chicken.png');
createOppositeSizeSmallDynami(600, 300, '../images/fire.PNG');
createOppositeSizeSmallDynami(600, 900, '../images/fireOn.PNG');

function createSmallDynami(x, y, dynami) {
    const tree = document.createElement('img'); 
    tree.src = dynami;  
    tree.className = 'smallAnimals';
    tree.style.position = 'absolute';  
    tree.style.left = `${x}px`; 
    tree.style.top = `${y}px`;  
    document.body.appendChild(tree);  

    addObject(x, y,tree.offsetWidth , tree.offsetHeight);
}
createSmallDynami(200, 400, '../images/rabbit.PNG');
createSmallDynami(360, 260, '../images/cat.png');
createSmallDynami(700, 690, '../images/sign.PNG');
createSmallDynami(300, 960, '../images/arrows.PNG');

function createSquareMediumDynami(x, y, dynami) {
    const tree = document.createElement('img'); 
    tree.src = dynami;  
    tree.className = 'squareMediumDynami';
    tree.style.position = 'absolute';  
    tree.style.left = `${x}px`; 
    tree.style.top = `${y}px`;  
    document.body.appendChild(tree);  

    addObject(x, y,tree.offsetWidth , tree.offsetHeight);
}
createSquareMediumDynami(370, 860, '../images/mounk.PNG');
createSquareMediumDynami(400, 900, '../images/mounkey.PNG');


function createMediumDynami(x, y, dynami) {
    const tree = document.createElement('img'); 
    tree.src = dynami;  
    tree.className = 'mediumAnimals';
    tree.style.position = 'absolute';  
    tree.style.left = `${x}px`; 
    tree.style.top = `${y}px`;  
    document.body.appendChild(tree);  

    addObject(x, y,tree.offsetWidth , tree.offsetHeight);
}
createMediumDynami(860, 200, '../images/cow.png');
createMediumDynami(1000, 90, '../images/barrel.PNG');
createMediumDynami(700, 90, '../images/flower.PNG');



function createBigDynami(x, y, bigDynami) {
    const tree = document.createElement('img'); 
    tree.src = bigDynami; 
    tree.className = 'bigDynami';
    tree.style.position = 'absolute'; 
    tree.style.left = `${x}px`; 
    tree.style.top = `${y}px`; 
    document.body.appendChild(tree); 

    addObject(x, y, tree.offsetWidth , tree.offsetHeight);
}

createBigDynami(800, 690, '../images/wagon.PNG');
createBigDynami(110, 590, '../images/hut.PNG');

/*מיקום פטריות*/

let cntPit = 0;//כמות הפטריות שנאספו
const pits = [];//שמירת הפטריות במערך

function createPit(x, y, src) {
    const pit = document.createElement('img');
    pit.src = src;
    pit.className = 'pit';
    pit.style.position = 'absolute';
    pit.style.left = `${x}px`;
    pit.style.top = `${y}px`;
    document.body.appendChild(pit);

    pits.push(pit); // הוספת הפטריה למערך הפטריות
}
createPit(350, 200, '../images/pitblue2.png');
createPit(50, 900, '../images/pitblue2.png');
createPit(1200, 600, '../images/pitblue2.png');
createPit(0, 500, '../images/pitblue2.png');
createPit(1200, 300, '../images/pitblue2.png');
createPit(350, 600, '../images/pitblue2.png');
createPit(50, 270, '../images/pitblue2.png');

createPit(300, 0, '../images/pitred.png');
createPit(0, 100, '../images/pitred.png');
createPit(200, 350, '../images/pitred.png');
createPit(900, 300, '../images/pitred.png');
createPit(1100, 500, '../images/pitred.png');
createPit(100, 550, '../images/pitred.png');
createPit(200, 500, '../images/pitred.png');

createPit(500, 20, '../images/pitblue.png');
createPit(1000, 300, '../images/pitblue.png');
createPit(1100, 100, '../images/pitblue.png');
createPit(500, 500, '../images/pitblue.png');
createPit(200, 920, '../images/pitblue.png');
createPit(300, 620, '../images/pitblue.png');
createPit(1200, 650, '../images/pitblue.png');

createPit(1100, 0, '../images/pitred2.png');
createPit(700, 300, '../images/pitred2.png');
createPit(1000, 910, '../images/pitred2.png');
createPit(1100, 700, '../images/pitred2.png');
createPit(650, 800, '../images/pitred2.png');
createPit(800, 600, '../images/pitred2.png');
createPit(200, 1050, '../images/pitred2.png');

createPit(130, 10, '../images/pityellow.png');
createPit(950, 150, '../images/pityellow.png');
createPit(1130, 400, '../images/pityellow.png');
createPit(10, 400, '../images/pityellow.png');
createPit(400, 700, '../images/pityellow.png');
createPit(460, 600, '../images/pityellow.png');
createPit(1200, 150, '../images/pityellow.png');
createPit(300, 300, '../images/pityellow.png');

createPit(330, 100, '../images/pitbrown.png');
createPit(400, 400, '../images/pitbrown.png');
createPit(1030, 200, '../images/pitbrown.png');
createPit(150, 200, '../images/pitbrown.png');
createPit(1000, 400, '../images/pitbrown.png');
createPit(30, 650, '../images/pitbrown.png');
createPit(0, 800, '../images/pitbrown.png');

createPit(600, 50, '../images/pitbrown2.png');
createPit(700, 400, '../images/pitbrown2.png');
createPit(500,1050 , '../images/pitbrown2.png');
createPit(600, 950, '../images/pitbrown2.png');
createPit(1100, 800, '../images/pitbrown2.png');
createPit(900, 500, '../images/pitbrown2.png');
createPit(900, 500, '../images/pitbrown2.png');
createPit(1000, 1050,'../images/pitbrown2.png');

/*מיקום דמות*/
let character; //הדמות
let x = 825;   // מיקום ראשוני מצד שמאל
let y = 0;     // מיקום ראשוני מצד ימין
const step = 10; // כמות הפסיעות בכל אירוע מקלדת 10 פיקסלים
const scrollMargin = 100; // שוליים עבור הגלילה 

function createCharacter(x, y) {
    character = document.createElement('img');  
    character.src = '../images/character.png';
    character.id = 'character'; 
    character.style.position = 'absolute'; 
    character.style.left = `${x}px`;  
    character.style.top = `${y}px`;  
    document.body.appendChild(character); 
}
// מזמן את הפונקציבה של יצירת הדמות למיקום התחלתי
createCharacter(x, y);

/*מיקום העגול של ייצוג כמות הפטריות וכמות הפטריות בתוכו*/
function createCirckle(x, y) {
    const circleCntPit = document.createElement('img');
    circleCntPit.src = '../images/circleCntPit1.png';
    circleCntPit.id = 'circle';
    circleCntPit.style.position = 'fixed';
    circleCntPit.style.right = `0px`;
    circleCntPit.style.top = `0px`;
    document.body.appendChild(circleCntPit);

    const pitCountElement = document.querySelector('#ApearanceCntPit');
    pitCountElement.style.right = `30px`;
    pitCountElement.style.top = `18px`;

}
createCirckle();

/*אפשרות הזזה דמות ע"י אירועי מקלדת (כולל ספירת כמות ההתנגשויות עם הפטריות)*/
function handleKeyDown(event) {
    if (gameOver || gameSuccess) {
        stopSound(); // הפסקת הצליל אם המשחק הסתיים
        return;
    }

    const prevX = x;
    const prevY = y;

    switch (event.key) {
        case 'ArrowUp':
            if (y - step >= 0) y -= step;
            break;
        case 'ArrowDown':
            if (y + step <= document.body.scrollHeight - character.offsetHeight) y += step;
            break;
        case 'ArrowLeft':
            if (x - step >= 0) x -= step;
            break;
        case 'ArrowRight':
            if (x + step <= document.body.scrollWidth - character.offsetWidth) x += step;
            break;
    }

    // מעדכן את המיקום של הדמות
    character.style.left = `${x}px`;
    character.style.top = `${y}px`;

    // מזמן את הפונקציה לבדוק אם יש התנגשות עם הפטריות
    checkPitCollisions();

    // מזמן את הפונקציה שהדךף יגלל עם הוזזת הבובה
    requestAnimationFrame(updateScroll);

    event.preventDefault();

    //מזמן פונקציה שבודקת אם יש התנגשות עם אחד מהמכשולים
    if (isCollision(x, y, character.offsetWidth, character.offsetHeight)) {
        x = prevX; // אם כן מאפס למצב הקודם
        y = prevY; 
    }

    // מזמן פונקציה שגורמת להפעלת הצליל בלופים אם המשחק עדיין פעיל 
    playSoundLoop();
}



//פונקציה שגורמת לגלילת המשחק כאשר מוזיזית את הדמות
function updateScroll() {
    const rect = character.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // גלול למטה אם הדמות נמצאת בחלק התתחתון של המסך 
    if (rect.bottom > viewportHeight - scrollMargin) {
        window.scrollBy(0, rect.bottom - viewportHeight + scrollMargin);
    }

    // גלול למעלה אם הדמות נמצאת בחלק העליון של המסך
    if (rect.top < scrollMargin) {
        window.scrollBy(0, rect.top - scrollMargin);
    }
}

//מזמן את הפונקציה של הוזזת הדמות במקרה של אירועי מקלדת
document.addEventListener('keydown', handleKeyDown);


/*הצגת כמות הפטריות שנאספו*/

function updatePitCountDisplay() {
    const pitCountElement = document.getElementById('ApearanceCntPit');
    if (pitCountElement) {
        pitCountElement.textContent = `${cntPit}/40`;
    }
}


/*בדיקות של התנגשויות */


//פונקציה שבודקת התנגשויות של הדמות עם מכשולים
function isCollision(x, y, width, height) {
    return objects.some(obj => {
        return !(x + width <= obj.x ||
                 x >= obj.x + obj.width ||
                 y + height <= obj.y ||
                 y >= obj.y + obj.height);
    });
}

//פונקציה שבודקת התנגשויות של הדמות עם פטריות
function isTouchingPit(characterRect, pitRect) {
    return !(characterRect.right < pitRect.left ||
             characterRect.left > pitRect.right ||
             characterRect.bottom < pitRect.top ||
             characterRect.top > pitRect.bottom);
}



//ניהול הטיימר
let timeLeft = 60;
const timerElement = document.getElementById('timer');
const modal = document.getElementById('game-over-modal');
const modalVictory=document.getElementById('victory-modal');
const retryButton = document.getElementById('retry-button');
const retryButtonVictory = document.getElementById('retry-button-victory');
function updateTimer() {
    if (timeLeft <= 0) {
        timerElement.innerText = "time out!";
        if (!gameSuccess) {
            showGameOverModal(); // הצג חלונית סיום אם הזמן אזל
        }
        return;
    }
    timerElement.innerText = timeLeft;
    timeLeft--;
}



// הפעל את הפונקציה `updateTimer` כל שנייה
const timerInterval = setInterval(updateTimer, 1000);

// הפעל את הפונקציה פעם אחת מיד בהתחלה
updateTimer();


let gameSuccess = false;
let gameOver = false;
function showGameOverModal() {
    modal.style.display = 'flex'; // מציג את חלונית הסיום
    gameOver = true; // הגדרת מצב המשחק כמשחק שנגמר
    stopSound(); // הפסק את הצליל
    failSound.play(); // השמעת הצליל של הכישלון
}

retryButton.addEventListener('click', function() {
    modal.style.display = 'none'; // מסתיר את חלונית הסיום
    gameOver = false; // מחזיר את מצב המשחק למצב פעיל
    location.reload(); // טוען מחדש את הדף
});

/*ניצחון*/

// פונקציה שתציג את חלונית הניצחון
function showVictoryModal() {
    modalVictory.style.display = 'flex';
    stopSound(); // הפסק את הצליל כאשר המשחק מנצח
    successSound.play();
}

retryButtonVictory.addEventListener('click', function() {
    modalVictory.style.display = 'none';
    gameSuccess = false;
    location.reload(); // טען מחדש את הדף
});

function checkPitCollisions() {
   const characterRect = character.getBoundingClientRect();// בודק אם יש התנגשויות עם פטריות
   pits.forEach((pit, index) => {
       const pitRect = pit.getBoundingClientRect();
       if (isTouchingPit(characterRect, pitRect)) {//אם כן
           pit.remove(); //  מסיר את הפטריה מהמסך
           pits.splice(index, 1); // מסיר את הפטריה מהמערך
           cntPit++; // מגדיל את כמות הפטריות שנאספו ב1
           updatePitCountDisplay(); // מזמן את הפונ' שמציגה את כמות הפטריות שנאספו

            // בודק עבור ניצחון
            if (cntPit >= 40) {
                gameSuccess = true;
                stopTimer(); // מזמן פונ' שעוצרת את הטיימר
                showVictoryModal(); // מזמן פונקציה שתציג את חלונית הניצחון
            }
        }
    });
}

// פונ' שעוצרת את הטיימר
function stopTimer() {
    clearInterval(timerInterval); 
}

/*צליל בשעת המשחק*/
// טעינת הצלילים
const playSound = new Audio('../sounds/play.mp3'); //נתיב לקובץ הצליל שלי
const failSound=new Audio('../sounds/fail.mp3');
const successSound=new Audio('../sounds/sucssefull.mp3');

// פונקציה להפעיל את הצליל בלופים
function playSoundLoop() {
    playSound.loop = true; // הגדרת הצליל להתנגן בלופים
    playSound.play(); // השמעת הצליל
}

// פונקציה להפסיק את הצליל
function stopSound() {
    playSound.pause(); // עצירת הצליל
    playSound.currentTime = 0; // החזרת זמן הצליל להתחלה
}