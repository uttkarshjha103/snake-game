// Game constants
const GRID_SIZE = 20;
const CELL_SIZE = 30;
const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;
const TICK_RATE = 100; // milliseconds

// Game state
const GameStatus = {
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAME_OVER: 'game_over',
    NOT_STARTED: 'not_started'
};

const Direction = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 }
};

// Game class
class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.scoreElement = document.getElementById('score');
        this.statusElement = document.getElementById('status');
        
        this.reset();
        this.setupControls();
        this.draw();
    }
    
    reset() {
        // Initialize snake at center
        const centerX = Math.floor(GRID_SIZE / 2);
        const centerY = Math.floor(GRID_SIZE / 2);
        
        this.snake = [
            { x: centerX, y: centerY },
            { x: centerX - 1, y: centerY },
            { x: centerX - 2, y: centerY }
        ];
        
        this.direction = Direction.RIGHT;
        this.nextDirection = Direction.RIGHT;
        this.food = this.spawnFood();
        this.score = 0;
        this.status = GameStatus.NOT_STARTED;
        this.lastUpdate = 0;
        
        this.updateScore();
        this.updateStatus('Press Space to Start');
    }
    
    spawnFood() {
        let food;
        do {
            food = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE)
            };
        } while (this.isOnSnake(food));
        return food;
    }
    
    isOnSnake(pos) {
        return this.snake.some(segment => segment.x === pos.x && segment.y === pos.y);
    }
    
    setupControls() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e.key);
        });
        
        // Mobile controls
        document.getElementById('btnUp').addEventListener('click', () => this.changeDirection(Direction.UP));
        document.getElementById('btnDown').addEventListener('click', () => this.changeDirection(Direction.DOWN));
        document.getElementById('btnLeft').addEventListener('click', () => this.changeDirection(Direction.LEFT));
        document.getElementById('btnRight').addEventListener('click', () => this.changeDirection(Direction.RIGHT));
        document.getElementById('btnPause').addEventListener('click', () => this.togglePause());
    }
    
    handleKeyPress(key) {
        key = key.toLowerCase();
        
        // Direction controls
        if ((key === 'arrowup' || key === 'w') && this.direction !== Direction.DOWN) {
            this.changeDirection(Direction.UP);
        } else if ((key === 'arrowdown' || key === 's') && this.direction !== Direction.UP) {
            this.changeDirection(Direction.DOWN);
        } else if ((key === 'arrowleft' || key === 'a') && this.direction !== Direction.RIGHT) {
            this.changeDirection(Direction.LEFT);
        } else if ((key === 'arrowright' || key === 'd') && this.direction !== Direction.LEFT) {
            this.changeDirection(Direction.RIGHT);
        }
        // Pause
        else if (key === ' ') {
            this.togglePause();
        }
        // Restart
        else if ((key === 'r' || key === 'enter') && this.status === GameStatus.GAME_OVER) {
            this.reset();
            this.start();
        }
    }
    
    changeDirection(newDirection) {
        // Start game if not started
        if (this.status === GameStatus.NOT_STARTED) {
            this.start();
        }
        
        // Prevent opposite direction
        const opposites = {
            [Direction.UP]: Direction.DOWN,
            [Direction.DOWN]: Direction.UP,
            [Direction.LEFT]: Direction.RIGHT,
            [Direction.RIGHT]: Direction.LEFT
        };
        
        if (newDirection !== opposites[this.direction]) {
            this.nextDirection = newDirection;
        }
    }
    
    togglePause() {
        if (this.status === GameStatus.PLAYING) {
            this.status = GameStatus.PAUSED;
            this.updateStatus('PAUSED');
        } else if (this.status === GameStatus.PAUSED) {
            this.status = GameStatus.PLAYING;
            this.updateStatus('');
        } else if (this.status === GameStatus.NOT_STARTED) {
            this.start();
        }
    }
    
    start() {
        this.status = GameStatus.PLAYING;
        this.updateStatus('');
        this.lastUpdate = Date.now();
        this.gameLoop();
    }
    
    gameLoop() {
        const now = Date.now();
        const deltaTime = now - this.lastUpdate;
        
        if (this.status === GameStatus.PLAYING && deltaTime >= TICK_RATE) {
            this.update();
            this.lastUpdate = now;
        }
        
        this.draw();
        
        if (this.status !== GameStatus.GAME_OVER) {
            requestAnimationFrame(() => this.gameLoop());
        }
    }
    
    update() {
        // Update direction
        this.direction = this.nextDirection;
        
        // Calculate new head position
        const head = this.snake[0];
        const newHead = {
            x: head.x + this.direction.x,
            y: head.y + this.direction.y
        };
        
        // Check wall collision
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || 
            newHead.y < 0 || newHead.y >= GRID_SIZE) {
            this.gameOver();
            return;
        }
        
        // Check self collision
        if (this.isOnSnake(newHead)) {
            this.gameOver();
            return;
        }
        
        // Add new head
        this.snake.unshift(newHead);
        
        // Check food collision
        if (newHead.x === this.food.x && newHead.y === this.food.y) {
            this.score += 10;
            this.updateScore();
            this.food = this.spawnFood();
        } else {
            // Remove tail if not eating
            this.snake.pop();
        }
    }
    
    gameOver() {
        this.status = GameStatus.GAME_OVER;
        this.updateStatus('GAME OVER - Press R to Restart');
    }
    
    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
        
        // Draw grid
        this.ctx.strokeStyle = '#2a2a2a';
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= GRID_SIZE; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * CELL_SIZE, 0);
            this.ctx.lineTo(i * CELL_SIZE, CANVAS_SIZE);
            this.ctx.stroke();
            
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * CELL_SIZE);
            this.ctx.lineTo(CANVAS_SIZE, i * CELL_SIZE);
            this.ctx.stroke();
        }
        
        // Draw snake
        this.snake.forEach((segment, index) => {
            this.ctx.fillStyle = index === 0 ? '#00ff00' : '#00cc00';
            this.ctx.fillRect(
                segment.x * CELL_SIZE + 1,
                segment.y * CELL_SIZE + 1,
                CELL_SIZE - 2,
                CELL_SIZE - 2
            );
        });
        
        // Draw food
        this.ctx.fillStyle = '#ff0000';
        this.ctx.beginPath();
        this.ctx.arc(
            this.food.x * CELL_SIZE + CELL_SIZE / 2,
            this.food.y * CELL_SIZE + CELL_SIZE / 2,
            CELL_SIZE / 2 - 2,
            0,
            Math.PI * 2
        );
        this.ctx.fill();
        
        // Draw game over overlay
        if (this.status === GameStatus.GAME_OVER) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
            
            this.ctx.fillStyle = '#ff0000';
            this.ctx.font = 'bold 48px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('GAME OVER', CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 20);
            
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '24px Arial';
            this.ctx.fillText('Press R or Enter to Restart', CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 30);
        }
        
        // Draw paused overlay
        if (this.status === GameStatus.PAUSED) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            this.ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
            
            this.ctx.fillStyle = '#f39c12';
            this.ctx.font = 'bold 48px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('PAUSED', CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 20);
            
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '24px Arial';
            this.ctx.fillText('Press Space to Resume', CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 30);
        }
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score;
    }
    
    updateStatus(text) {
        this.statusElement.textContent = text;
        this.statusElement.className = 'status-display';
        
        if (this.status === GameStatus.GAME_OVER) {
            this.statusElement.classList.add('game-over');
        } else if (this.status === GameStatus.PAUSED) {
            this.statusElement.classList.add('paused');
        }
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    new SnakeGame();
});
