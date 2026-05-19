let canvas = document.getElementById("canvas");
canvas.width = 800;
canvas.height = 600;
let ctx = canvas.getContext("2d");

//game state variable
let gameActive = true;

//game variables
let score = 0;
let hp = 3;

//defining the alien army
let army = [];
let rows = 4;
let columns = 8;

//alien variables
let orizontalDirection = 1;
let alienSpeed = 1;

//populating the alien army array with alien objects
for (let i = 0; i < columns; i++) {
    for (let j = 0; j < rows; j++) {
        army.push({ 
            x: i * 70 + 50,
            y: j * 30 + 50, 
            width: 30, 
            height: 15 
        });
    }
}

//defining the player dimensions and position
let playerW = 25;
let playerH = 15;
let playerX = (canvas.width / 2) - (playerW / 2);
let playerY = canvas.height - 60;

//barrier variables
let barriers = [];

//creating 3 barriers
for (let i = 0; i < 3; i++) {
    barriers.push({
        x: i * 250 + 100,
        y: 450,
        width: 80,
        height: 40,
        health: 10
    }); 
}

//moving variables
let moveLeft = false;
let moveRight = false;

//player bullet variables
let bullets = [];
let bulletW = 5;
let bulletH = 10;

//enemy bullet variables
let enemyBullets = [];
let enemyBullW = 5;
let enemyBullH = 10;

//create the stars background
let stars = [];
for (let i = 0; i < 100; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5
    });
}

//using the event to check which button has been pressed down/up
document.addEventListener('keydown', function(event) {
    if (event.code == 'ArrowLeft') {
        moveLeft = true;
    } 
    else if (event.code == 'ArrowRight') {
        moveRight = true;
    } 
    else if (event.code == 'Space') {
        //the bullets will be fired from the player center top
        if (bullets.length == 0) {
            bullets.push({
                //center the bullet on the player
                x: playerX + (playerW/2) - (bulletW/2), 
                y: playerY, 
                w: bulletW, 
                h: bulletH
            });
        }
    }
});
//stop moving when the button is released
document.addEventListener('keyup', function(event) {
    if (event.code == 'ArrowLeft') {
        moveLeft = false;
    } else if (event.code == 'ArrowRight') {
        moveRight = false;
    }
});


function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameActive == true) {
        //calculate full and half hearts for health display
        let fullHearts = Math.floor(hp);
        let halfHeart = "";
        if (hp % 1 != 0) {
            halfHeart = "💔";
        }

        //update score and health display
        document.getElementById("score").innerText = "Score: " + score;
        //create the health system with hearts
        document.getElementById("health").innerText = "Health: " + "❤️".repeat(fullHearts) + halfHeart;
    
        //make the player move by decreasing or increasing the X speed
        if (moveLeft == true) {
            playerX -= 3;
        } else if (moveRight == true) {
            playerX += 3;
        }

        //check if the player goes outside the canvas
        if (playerX < 0) {
            playerX = 0;
        } else if (playerX + playerW > canvas.width) {
            playerX = canvas.width - playerW;
        }

        //draw the stars background
        ctx.fillStyle = "white";
        for (let i = 0; i < stars.length; i++) {
            let star = stars[i];
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
            stars[i].y += 0.5;
            if (stars[i].y > canvas.height) {
                stars[i].y = 0;
                stars[i].x = Math.random() * canvas.width;
            }
        }

        //draw the player
        ctx.fillStyle = "darkblue";
        ctx.fillRect(playerX, playerY, playerW, playerH);

        //draw the alien army
        ctx.fillStyle = "goldenrod";
        for (let i = 0; i < army.length; i++) {
            let alien = army[i];
            ctx.fillRect(alien.x, alien.y, alien.width, alien.height);
        }

        //draw the barriers
        for (let i = 0; i < barriers.length; i++) {
            let shield = barriers[i];
            //change the color based on health
            ctx.fillStyle = "rgba(0, 0, 139, " + (shield.health / 10) + ")";
            ctx.fillRect(shield.x, shield.y, shield.width, shield.height);
            ctx.fillStyle = "goldenrod";
            ctx.font = "15px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            //write the health points
            ctx.fillText("HP: " + shield.health, shield.x + shield.width/2, shield.y + shield.height/2);
        }

        //draw and move the player bullets
        for (let i = bullets.length-1; i>= 0; i--) {
            bullets[i].y -= 5;
            ctx.fillStyle = "turquoise";
            ctx.fillRect(bullets[i].x, bullets[i].y, bulletW, bulletH);
            if (bullets[i].y < 0) {
                bullets.splice(i, 1);
            }
            //check for bullet collision with aliens
            for (let j = army.length-1; j >= 0; j--) {
                //collision detection
                if (bullets[i].x + bulletW > army[j].x &&
                    bullets[i].x < army[j].x + army[j].width &&
                    bullets[i].y + bulletH > army[j].y &&
                    bullets[i].y < army[j].y + army[j].height
                ) {
                    //remove alien and bullet upon collision and update score
                    army.splice(j, 1);
                    bullets.splice(i, 1);
                    score += 30;
                    break;
                }
            }
            //check for bullet collision with barriers
            for (let k = barriers.length-1; k >= 0; k--) {
                //collision detection
                if (bullets[i].x + bulletW > barriers[k].x &&
                    bullets[i].x < barriers[k].x + barriers[k].width &&
                    bullets[i].y + bulletH > barriers[k].y &&
                    bullets[i].y < barriers[k].y + barriers[k].height 
                ) {
                    //remove the bullet if it hit the barrier
                    bullets.splice(i, 1);
                    break;
                }
            }
        }

        //enemy shooting logic
        if (Math.random() < 0.01 && army.length > 0) {
            //select a random alien to shoot
            let shooterIndex = Math.floor(Math.random() * army.length);
            let shooter = army[shooterIndex];
            //create a new enemy bullet
            enemyBullets.push({
                x: shooter.x,
                y: shooter.y,
                w: enemyBullW,
                h: enemyBullH
            });
        }

        //draw and move the enemy bullets
        for (let i = enemyBullets.length - 1; i >= 0; i--) {
            enemyBullets[i].y += 2;
            ctx.fillStyle = "red";
            ctx.fillRect(enemyBullets[i].x, enemyBullets[i].y, enemyBullW, enemyBullH);

            for (let k = barriers.length - 1; k >= 0; k--) {
                //collision detection
                if (enemyBullets[i].x + enemyBullW > barriers[k].x &&
                    enemyBullets[i].x < barriers[k].x + barriers[k].width &&
                    enemyBullets[i].y + enemyBullH > barriers[k].y &&
                    enemyBullets[i].y < barriers[k].y + barriers[k].height 
                ) {
                    //remove the bullet if it hit the barrier
                    enemyBullets.splice(i, 1);
                    barriers[k].health -= 1;
                    if (barriers[k].health <= 0) {
                        barriers.splice(k, 1);
                    }
                    break;
                }
            }

            //check for collision with player
            if (
                enemyBullets[i].x + enemyBullW > playerX &&
                enemyBullets[i].x < playerX + playerW &&
                enemyBullets[i].y + enemyBullH > playerY &&
                enemyBullets[i].y < playerY + playerH 
            ) {
                //remove the bullet and decrease player health
                enemyBullets.splice(i, 1);
                hp -= 0.5;
                break;
            }
        }

        let edgeHit = false;

        //move the alien army
        for (let i = 0; i < army.length; i++) {
            //move each alien
            let alien = army[i];
            alien.x += orizontalDirection * alienSpeed;
            //check if any alien hits the edge of the canvas
            if (alien.x + alien.width >= canvas.width || alien.x <= 0) {
                edgeHit = true;
            }
        }
        if (edgeHit == true) {
            //reverse direction and move down
            orizontalDirection *= -1;
            for (let j = 0; j < army.length; j++) {
                army[j].y += 20;
            }
        }

        //check the end game conditions
        //game over for player health
        if (hp <= 0) {
            gameActive = false;
            //display the game over message
            document.getElementById("message").innerText = "GAME OVER";
            document.getElementById("message").style.display = "block";
        }
        //game over if aliens positions is too low
        for (let i = 0; i < army.length; i++) {
            if (army[i].y + army[i].height >= playerY) {
                gameActive = false;
                //display the game over message
                document.getElementById("message").innerText = "GAME OVER! \nTHEY HAVE LANDED!";
                document.getElementById("message").style.display = "block";
                break;
            }
        }
        //game win if all aliens are destroyed
        if (army.length == 0) {
            gameActive = false;
            //display the win message with the final score
            document.getElementById("message").innerText = "YOU WIN! " + "\nYour score: " + score;
            document.getElementById("message").style.display = "block";
        }
    }
}

function restart() {

    //remove the focus from the button
    document.getElementById("reset").blur();

    //hide the end game message
    document.getElementById("message").style.display = "none";

    //reset the variables to restart the game
    gameActive = true;
    score = 0;
    hp = 3;
    army = [];
    bullets = [];
    enemyBullets = [];
    barriers = [];
    playerX = (canvas.width / 2) - (playerW / 2);
    playerY = canvas.height - 60;

    //recreate the barriers
    for (let i = 0; i < 3; i++) {
        barriers.push({
            x: i * 250 + 100,
            y: 450,
            width: 80,
            height: 40,
            health: 10
        }); 
    }

    //recreate the alien army
    for (let i = 0; i < columns; i++) {
        for (let j = 0; j < rows; j++) {
            army.push({ 
                x: i * 70 + 50,
                y: j * 30 + 50, 
                width: 30, 
                height: 15 
            });
        }
    }
}

setInterval(loop, 10);