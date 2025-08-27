
let character; // Global variable to store the character element
let x = 825;   // Initial x position
let y = 0;     // Initial y position
const step = 10; // Number of pixels to move per key press
const scrollMargin = 100; // Margin to start scrolling when the character is near the edge

function createCharacter(x, y) {
    character = document.createElement('img');  // Create the 'img' tag
    character.src = '../images/character.png';  // Set the source of the image
    character.id = 'character';  // Add a class for styling
    character.style.position = 'absolute';  // Position the character absolutely
    character.style.left = `${x}px`;  // Set the horizontal position
    character.style.top = `${y}px`;  // Set the vertical position
    document.body.appendChild(character);  // Add the character to the body
}

function handleKeyDown(event) {
    switch (event.key) {
        case 'ArrowUp':
            if (y - step >= 0) y -= step;  // Move up if within bounds
            break;
        case 'ArrowDown':
            if (y + step <= document.body.scrollHeight - character.offsetHeight) y += step;  // Move down if within bounds
            break;
        case 'ArrowLeft':
            if (x - step >= 0) x -= step;  // Move left if within bounds
            break;
        case 'ArrowRight':
            if (x + step <= document.body.scrollWidth - character.offsetWidth) x += step;  // Move right if within bounds
            break;
    }

    // Update the position of the character
    character.style.left = `${x}px`;
    character.style.top = `${y}px`;

    // Request animation frame for smooth scrolling
    requestAnimationFrame(updateScroll);

    // Prevent the default action of the arrow keys (scrolling)
    event.preventDefault();
}

function updateScroll() {
    const rect = character.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Scroll down if the character is within the scroll margin of the bottom
    if (rect.bottom > viewportHeight - scrollMargin) {
        window.scrollBy(0, rect.bottom - viewportHeight + scrollMargin);
    }

    // Scroll up if the character is within the scroll margin of the top
    if (rect.top < scrollMargin) {
        window.scrollBy(0, rect.top - scrollMargin);
    }

    // Scroll right if the character is within the scroll margin of the right
    if (rect.right > viewportWidth - scrollMargin) {
        window.scrollBy(rect.right - viewportWidth + scrollMargin, 0);
    }

    // Scroll left if the character is within the scroll margin of the left
    if (rect.left < scrollMargin) {
        window.scrollBy(rect.left - scrollMargin, 0);
    }
}

// Create the character at the initial position
createCharacter(x, y);

// Event listener for keydown events
document.addEventListener('keydown', handleKeyDown);

// JavaScript function to create and position trees
function createTree(x, y) {
    const tree = document.createElement('img');  // Use 'img' tag instead of 'div'
    tree.src = '../images/flowerTree.PNG';  // Set the source of the image
    tree.className = 'tree';  // Add a class for styling
    tree.style.position = 'absolute';  // Position the tree absolutely
    tree.style.left = `${x}px`;  // Set the horizontal position
    tree.style.top = `${y}px`;  // Set the vertical position
    document.body.appendChild(tree);  // Add the tree to the body
}

// Example usage of createTree function
createTree(10, 10);
createTree(200, 100);
createTree(400, 150);
createTree(1155, 400);
createTree(100, 225);
createTree(50, 400);
createTree(300, 400);
createTree(1100, 200);
createTree(1150, 0);
createTree(0, 700);
createTree(200, 600);

function createDynami(x, y, dynami) {
    const tree = document.createElement('img');  // Use 'img' tag instead of 'div'
    tree.src = dynami;  // Set the source of the image
    tree.className = 'zoo';  // Add a class for styling
    tree.style.position = 'absolute';  // Position the tree absolutely
    tree.style.left = `${x}px`;  // Set the horizontal position
    tree.style.top = `${y}px`;  // Set the vertical position
    document.body.appendChild(tree);  // Add the tree to the body
}

createDynami(400, 900, '../images/mounkey.PNG');
createDynami(150, 850, '../images/mounk.PNG');
createDynami(600, 300, '../images/fire.PNG');
createDynami(700, 990, '../images/fireOn.PNG');
createDynami(700, 690, '../images/sign.PNG');
createDynami(300, 960, '../images/arrows.PNG');
createDynami(700, 90, '../images/treeTrunk.PNG');
createDynami(600, 490, '../images/treeTrunk.PNG');
createDynami(1000, 90, '../images/barrel.PNG');
createDynami(800, 500, '../images/turtle.PNG');
createDynami(200, 400, '../images/rabbit.PNG');
createDynami(360, 260, '../images/cat.png');
createDynami(860, 860, '../images/chicken.png');
createDynami(860, 200, '../images/cow.png');

function createBigDynami(x, y, bigDynami) {
    const tree = document.createElement('img');  // Use 'img' tag instead of 'div'
    tree.src = bigDynami;  // Set the source of the image
    tree.className = 'bigDynami';  // Add a class for styling
    tree.style.position = 'absolute';  // Position the tree absolutely
    tree.style.left = `${x}px`;  // Set the horizontal position
    tree.style.top = `${y}px`;  // Set the vertical position
    document.body.appendChild(tree);  // Add the tree to the body
}

createBigDynami(800, 690, '../images/wagon.PNG');
createBigDynami(110, 590, '../images/hut.PNG');
