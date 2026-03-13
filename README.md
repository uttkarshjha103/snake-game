# Snake Game - Web Version

A browser-based Snake game built with HTML5, CSS3, and JavaScript. Play it anywhere, on any device!

## 🎮 Features

- Classic snake gameplay
- Responsive design (works on desktop and mobile)
- Touch controls for mobile devices
- Smooth animations
- Score tracking
- Pause/Resume functionality
- Game over and restart

## 🚀 How to Play Locally

1. Open `index.html` in any modern web browser
2. Use arrow keys or WASD to control the snake
3. Press Space to pause/resume
4. Press R or Enter to restart after game over

## 📱 Mobile Controls

On mobile devices, use the on-screen D-pad buttons to control the snake.

## 🌐 Deploy to Free Hosting

### Option 1: GitHub Pages (Recommended)

1. Create a GitHub account at https://github.com
2. Create a new repository (e.g., "snake-game")
3. Upload these files:
   - index.html
   - style.css
   - game.js
4. Go to Settings → Pages
5. Select "main" branch as source
6. Your game will be live at: `https://yourusername.github.io/snake-game`

### Option 2: Netlify

1. Go to https://www.netlify.com
2. Sign up for free
3. Drag and drop the `snake-game-web` folder
4. Your game will be live instantly with a URL like: `https://random-name.netlify.app`

### Option 3: Vercel

1. Go to https://vercel.com
2. Sign up for free
3. Click "New Project"
4. Import from GitHub or upload files
5. Deploy with one click

### Option 4: Surge.sh

1. Install surge: `npm install -g surge`
2. Navigate to the `snake-game-web` folder
3. Run: `surge`
4. Follow the prompts
5. Your game will be live at: `https://your-project-name.surge.sh`

### Option 5: Neocities

1. Go to https://neocities.org
2. Sign up for free
3. Upload the three files (index.html, style.css, game.js)
4. Your game will be live at: `https://yourusername.neocities.org`

## 📁 File Structure

```
snake-game-web/
├── index.html    # Main HTML file
├── style.css     # Styling and responsive design
├── game.js       # Game logic
└── README.md     # This file
```

## 🎯 Game Rules

- Eat the red food to grow and score points (+10 per food)
- Avoid hitting the walls
- Avoid hitting your own body
- The game gets harder as your snake grows longer

## 🛠️ Customization

You can easily customize the game by editing these values in `game.js`:

```javascript
const GRID_SIZE = 20;      // Board size (20x20 grid)
const CELL_SIZE = 30;      // Size of each cell in pixels
const TICK_RATE = 100;     // Game speed (lower = faster)
```

## 📝 Controls

**Desktop:**
- Arrow Keys or WASD: Move snake
- Space: Pause/Resume
- R or Enter: Restart (after game over)

**Mobile:**
- On-screen D-pad: Move snake
- Pause button: Pause/Resume

## 🎨 Color Scheme

- Background: Purple gradient
- Snake Head: Bright green (#00ff00)
- Snake Body: Green (#00cc00)
- Food: Red (#ff0000)
- Grid: Dark gray (#2a2a2a)

## 📄 License

Free to use and modify. Have fun! 🎉

## 🤝 Credits

Created as a web version of the classic Snake game.
