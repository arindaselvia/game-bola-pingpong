// Mengambil elemen kanvas dan konteks 2D
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Dimensi dan posisi objek game
const paddleWidth = 10;
const paddleHeight = 100;
const ballRadius = 7;

let player1Y = (canvas.height - paddleHeight) / 2;
let player2Y = (canvas.height - paddleHeight) / 2;

let ballX = canvas.width / 2;
let ballY = canvas.height / 2;

let ballSpeedX = 5;
let ballSpeedY = 5;

let player1Score = 0;
let player2Score = 0;

// Menggambar objek di kanvas
function drawRect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

function drawCircle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2, true);
    ctx.fill();
}

function drawText(text, x, y, color) {
    ctx.fillStyle = color;
    ctx.font = '30px Arial';
    ctx.fillText(text, x, y);
}

// Pergerakan raket pemain 2 (AI sederhana)
function moveAI() {
    const paddle2Center = player2Y + paddleHeight / 2;
    if (paddle2Center < ballY - 35) {
        player2Y += 6;
    } else if (paddle2Center > ballY + 35) {
        player2Y -= 6;
    }
}

// Menggerakkan bola dan mendeteksi tabrakan
function moveBall() {
    ballX += ballSpeedX;
    ballY += ballSpeedY;
    
    // Tabrakan dengan dinding atas dan bawah
    if (ballY + ballRadius > canvas.height || ballY - ballRadius < 0) {
        ballSpeedY = -ballSpeedY;
    }

    // Tabrakan dengan raket pemain 1
    if (ballX - ballRadius < paddleWidth && ballY > player1Y && ballY < player1Y + paddleHeight) {
        ballSpeedX = -ballSpeedX;
    }

    // Tabrakan dengan raket pemain 2
    if (ballX + ballRadius > canvas.width - paddleWidth && ballY > player2Y && ballY < player2Y + paddleHeight) {
        ballSpeedX = -ballSpeedX;
    }
    
    // Bola keluar dari batas
    if (ballX < 0) {
        player2Score++;
        resetBall();
    } else if (ballX > canvas.width) {
        player1Score++;
        resetBall();
    }
}

// Mengatur ulang posisi bola ke tengah
function resetBall() {
    ballX = canvas.width / 2;
    ballY = canvas.height / 2;
    ballSpeedX = -ballSpeedX;
}

// Memperbarui semua logika game
function update() {
    moveBall();
    moveAI();
}

// Menggambar ulang seluruh game
function draw() {
    // Latar belakang
    drawRect(0, 0, canvas.width, canvas.height, 'black');
    
    // Garis tengah
    drawRect(canvas.width / 2 - 1, 0, 2, canvas.height, 'white');
    
    // Raket dan bola
    drawRect(0, player1Y, paddleWidth, paddleHeight, 'white');
    drawRect(canvas.width - paddleWidth, player2Y, paddleWidth, paddleHeight, 'white');
    drawCircle(ballX, ballY, ballRadius, 'white');
    
    // Skor
    drawText(player1Score, canvas.width / 4, 50, 'white');
    drawText(player2Score, canvas.width * 3 / 4, 50, 'white');
}

// Loop game utama
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Menggerakkan raket pemain 1 dengan mouse
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseY = e.clientY - rect.top;
    player1Y = mouseY - paddleHeight / 2;
});

// Memulai game
gameLoop();