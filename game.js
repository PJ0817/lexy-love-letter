const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const levelName = document.getElementById("level-name");

const startScreen = document.getElementById("start-screen");
const levelScreen = document.getElementById("level-screen");
const victoryScreen = document.getElementById("victory-screen");

const WIDTH = 960;
const HEIGHT = 540;
const GRAVITY = 0.65;
const LEVEL_WIDTH = 3100;

let camera = 0;
let score = 0;
let lives = 3;
let currentLevel = 0;
let running = false;
let gameOver = false;

const keys = { left: false, right: false, jump: false };

const worlds = [
    {
        name: "WORLD 1-1",
        title: "Green Meadow",
        sky: "#79d9ff",
        ground: "#9b5b32",
        grass: "#45bd51",
        hill: "#64cb64",
        platform: "#d28a43"
    },
    {
        name: "WORLD 2-1",
        title: "Cloud Kingdom",
        sky: "#9cbaff",
        ground: "#8177b5",
        grass: "#f5f1ff",
        hill: "#dce4ff",
        platform: "#c7a6ff"
    },
    {
        name: "WORLD 3-1",
        title: "Volcano Adventure",
        sky: "#ff956b",
        ground: "#57364d",
        grass: "#d65a45",
        hill: "#a74448",
        platform: "#b85c45"
    }
];

let platforms = [];
let coins = [];
let enemies = [];
let pipes = [];
let blocks = [];
let particles = [];
let powerups = [];
let hazards = [];

const goat = {
    x: 100,
    y: 300,
    width: 38,
    height: 43,
    vx: 0,
    vy: 0,
    speed: 4.4,
    jumpPower: 13,
    grounded: false,
    facing: 1,
    invincible: 0,
    big: false,
    landTimer: 0,
    victoryDance: false
};

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = WIDTH * ratio;
    canvas.height = HEIGHT * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function rectangle(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function makeLevel() {
    platforms = [];
    coins = [];
    enemies = [];
    pipes = [];
    blocks = [];
    particles = [];
    powerups = [];
    hazards = [];

    const world = worlds[currentLevel];

    let groundSections = [];
    let ledges = [];

    if (currentLevel === 0) {
        groundSections = [
            [0, 650],
            [760, 1300],
            [1410, 1990],
            [2100, 2650],
            [2760, 3100]
        ];

        ledges = [
            [350, 360, 130],
            [550, 295, 120],
            [850, 365, 150],
            [1080, 300, 130],
            [1250, 245, 120],
            [1530, 360, 140],
            [1740, 300, 130],
            [1940, 245, 120],
            [2200, 360, 140],
            [2410, 295, 130],
            [2580, 235, 130],
            [2820, 350, 140]
        ];

        hazards = [];
    }

    if (currentLevel === 1) {
        groundSections = [
            [0, 420],
            [570, 330],
            [1030, 350],
            [1510, 340],
            [1980, 350],
            [2470, 630]
        ];

        ledges = [
            [300, 365, 115],
            [465, 295, 110],
            [690, 350, 120],
            [865, 265, 115],
            [1080, 330, 115],
            [1260, 245, 120],
            [1500, 350, 110],
            [1680, 275, 115],
            [1880, 340, 120],
            [2070, 255, 115],
            [2290, 345, 120],
            [2470, 270, 120],
            [2700, 335, 120],
            [2880, 260, 110]
        ];

        hazards = [
            { x: 510, y: 430, width: 38, height: 25, type: "cloud" },
            { x: 970, y: 430, width: 38, height: 25, type: "cloud" },
            { x: 1450, y: 430, width: 38, height: 25, type: "cloud" },
            { x: 1920, y: 430, width: 38, height: 25, type: "cloud" },
            { x: 2410, y: 430, width: 38, height: 25, type: "cloud" }
        ];
    }

    if (currentLevel === 2) {
        groundSections = [
            [0, 520],
            [680, 420],
            [1210, 420],
            [1740, 420],
            [2270, 420],
            [2800, 300]
        ];

        ledges = [
            [300, 355, 100],
            [520, 290, 95],
            [730, 350, 100],
            [920, 275, 95],
            [1130, 335, 100],
            [1320, 260, 95],
            [1450, 355, 100],
            [1660, 285, 95],
            [1870, 340, 100],
            [2080, 260, 95],
            [2290, 350, 100],
            [2490, 285, 95],
            [2690, 350, 100],
            [2880, 270, 100]
        ];

        hazards = [
            { x: 530, y: 440, width: 145, height: 30, type: "lava" },
            { x: 1100, y: 440, width: 110, height: 30, type: "lava" },
            { x: 1630, y: 440, width: 110, height: 30, type: "lava" },
            { x: 2160, y: 440, width: 110, height: 30, type: "lava" },
            { x: 2690, y: 440, width: 110, height: 30, type: "lava" }
        ];
    }

    groundSections.forEach(([x, width]) => {
        platforms.push({
            x,
            y: 460,
            width,
            height: 100,
            type: "ground"
        });
    });

    ledges.forEach(([x, y, width]) => {
        platforms.push({
            x,
            y,
            width,
            height: 24,
            type: "platform"
        });
    });

    for (let i = 0; i < 42; i++) {
        let x = 280 + i * 66;
        let y = 390 - (i % 3) * 45;

        if (currentLevel === 1) {
            y = 310 - (i % 3) * 40;
        }

        if (currentLevel === 2) {
            y = 370 - (i % 3) * 50;
        }

        coins.push({
            x,
            y,
            collected: false,
            bob: Math.random() * 6
        });
    }

    [
        [400, 260], [600, 168], [920, 265],
        [1150, 200], [1580, 260], [1790, 200],
        [2240, 260], [2450, 168]
    ].forEach(([x, y]) => {
        const blockIndex = blocks.length;

        blocks.push({
            x,
            y,
            used: false,
            broken: false,
            powerupType: blockIndex === 1 ? "mushroom" :
                         blockIndex === 7 ? "star" : null,
            special: blockIndex === 1 || blockIndex === 7
        });
    });

    [680, 1350, 2040, 2700].forEach((x, i) => {
        pipes.push({
            x,
            y: 385,
            width: 62,
            height: 75 + (i % 2) * 15,
            plantTimer: 0,
            plantHeight: 0,
            plantDefeatedTimer: 0,
            plantDefeated: false
        });
    });

    [530, 1050, 1660, 2330, 2860].forEach((x, i) => {
        enemies.push({
            x,
            y: 420,
            min: x - 70,
            max: x + 70,
            vx: (i % 2 === 0 ? 1.2 : -1.2) *
                (currentLevel === 2 ? 1.45 : 1),
            alive: true,
            type: currentLevel === 0 ? "meadow" :
                  currentLevel === 1 ? "cloud" : "fire",
            baseY: 420,
            phase: i * 1.7
        });
    });

    goat.x = 100;
    goat.y = 410;
    goat.vx = 0;
    goat.vy = 0;
    goat.grounded = false;
    goat.invincible = 0;
    goat.big = false;
    goat.landTimer = 0;
    goat.victoryDance = false;

    setGoatSize();

    camera = 0;
    gameOver = false;

    levelName.textContent = world.name;
    updateHUD();
}

function setGoatSize() {
    goat.width = goat.big ? 46 : 38;
    goat.height = goat.big ? 58 : 43;
}

function updateHUD() {
    scoreText.textContent = score;
    livesText.textContent = lives;
}

function drawCloud(x, y, size = 1) {
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.beginPath();
    ctx.arc(x, y, 24 * size, 0, Math.PI * 2);
    ctx.arc(x + 25 * size, y - 10 * size, 30 * size, 0, Math.PI * 2);
    ctx.arc(x + 55 * size, y, 23 * size, 0, Math.PI * 2);
    ctx.fill();
}

/* =========================================
   UPGRADED WORLD BACKGROUNDS
========================================= */

function drawBackground() {
    const world = worlds[currentLevel];
    const time = Date.now() / 1000;

    const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT);

    if (currentLevel === 0) {
        gradient.addColorStop(0, "#48bdf5");
        gradient.addColorStop(0.65, "#a5eaff");
        gradient.addColorStop(1, "#e4f9ff");
    } else if (currentLevel === 1) {
        gradient.addColorStop(0, "#526fc1");
        gradient.addColorStop(0.6, "#a4b8f5");
        gradient.addColorStop(1, "#e8dcff");
    } else {
        gradient.addColorStop(0, "#642f52");
        gradient.addColorStop(0.55, "#d85b62");
        gradient.addColorStop(1, "#ffad69");
    }

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // WORLD 1: GREEN MEADOW
    if (currentLevel === 0) {
        const sunX = 780 - camera * 0.06;

        const sunGlow = ctx.createRadialGradient(
            sunX, 105, 15,
            sunX, 105, 100
        );

        sunGlow.addColorStop(0, "rgba(255,248,175,0.65)");
        sunGlow.addColorStop(1, "rgba(255,248,175,0)");

        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(sunX, 105, 100, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff1a1";
        ctx.beginPath();
        ctx.arc(sunX, 105, 43, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff9d5";
        ctx.beginPath();
        ctx.arc(sunX - 12, 91, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(255,238,150,0.55)";
        ctx.lineWidth = 4;

        for (let i = 0; i < 12; i++) {
            const angle = i * Math.PI / 6;
            ctx.beginPath();
            ctx.moveTo(
                sunX + Math.cos(angle) * 57,
                105 + Math.sin(angle) * 57
            );
            ctx.lineTo(
                sunX + Math.cos(angle) * 72,
                105 + Math.sin(angle) * 72
            );
            ctx.stroke();
        }

        for (let i = 0; i < 8; i++) {
            const x = i * 190 - (camera * 0.12) % 1700;
            drawCloud(x + 40, 105 + (i % 3) * 30, 0.7);
        }

        for (let i = 0; i < 12; i++) {
            const x = i * 280 - (camera * 0.16) % 280;

            ctx.fillStyle = i % 2 === 0 ? "#75d17b" : "#8bdc83";
            ctx.beginPath();
            ctx.moveTo(x - 100, 460);
            ctx.quadraticCurveTo(x + 80, 245, x + 240, 460);
            ctx.closePath();
            ctx.fill();
        }

        for (let i = 0; i < 9; i++) {
            const x = i * 360 - (camera * 0.25) % 360;

            ctx.fillStyle = i % 2 === 0 ? "#4fbd68" : "#5ac873";
            ctx.beginPath();
            ctx.moveTo(x - 120, 470);
            ctx.quadraticCurveTo(x + 100, 330, x + 300, 470);
            ctx.closePath();
            ctx.fill();
        }

        for (let i = 0; i < 10; i++) {
            const x = i * 340 - (camera * 0.32) % 340;

            rectangle(x + 70, 350, 20, 105, "#805037");
            rectangle(x + 76, 355, 5, 95, "#a56b43");

            ctx.fillStyle = "#25894a";
            ctx.beginPath();
            ctx.arc(x + 78, 325, 39, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#37aa58";
            ctx.beginPath();
            ctx.arc(x + 52, 316, 27, 0, Math.PI * 2);
            ctx.arc(x + 99, 307, 31, 0, Math.PI * 2);
            ctx.arc(x + 78, 285, 29, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "rgba(175,255,165,0.35)";
            ctx.beginPath();
            ctx.arc(x + 66, 295, 12, 0, Math.PI * 2);
            ctx.fill();
        }

        for (let i = 0; i < 22; i++) {
            const x = (i * 127 - camera * 0.55) % 1100;
            const y = 420 + (i % 3) * 12;

            ctx.fillStyle = i % 2 === 0 ? "#fff5bd" : "#ffb5d0";
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.arc(x + 5, y + 2, 3, 0, Math.PI * 2);
            ctx.arc(x - 5, y + 2, 3, 0, Math.PI * 2);
            ctx.fill();

            rectangle(x - 1, y + 4, 2, 9, "#328d4e");
        }

        for (let i = 0; i < 12; i++) {
            const x = (i * 103 - camera * 0.2) % WIDTH;
            const y = 180 + (i * 37) % 170;
            const sparkle = Math.sin(time * 2 + i) * 2;

            ctx.fillStyle = "rgba(255,255,210,0.8)";
            ctx.beginPath();
            ctx.arc(x, y + sparkle, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // WORLD 2: CLOUD KINGDOM
    if (currentLevel === 1) {
        const moonX = 770 - camera * 0.05;

        const moonGlow = ctx.createRadialGradient(
            moonX, 105, 10,
            moonX, 105, 115
        );

        moonGlow.addColorStop(0, "rgba(255,255,230,0.5)");
        moonGlow.addColorStop(1, "rgba(255,255,230,0)");

        ctx.fillStyle = moonGlow;
        ctx.beginPath();
        ctx.arc(moonX, 105, 115, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff6c8";
        ctx.beginPath();
        ctx.arc(moonX, 105, 37, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#e9e5ff";
        ctx.beginPath();
        ctx.arc(moonX + 13, 93, 32, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < 45; i++) {
            const x = (i * 97 - camera * 0.08) % WIDTH;
            const y = 25 + (i * 53) % 245;
            const shine = 1 + Math.abs(Math.sin(time * 2 + i)) * 2;

            ctx.fillStyle = "rgba(255,255,230,0.9)";
            ctx.beginPath();
            ctx.arc(x, y, shine, 0, Math.PI * 2);
            ctx.fill();

            if (i % 5 === 0) {
                ctx.fillRect(x - 1, y - 7, 2, 14);
                ctx.fillRect(x - 7, y - 1, 14, 2);
            }
        }

        const castleX = 390 - camera * 0.16;

        ctx.fillStyle = "#8993d5";
        rectangle(castleX, 275, 180, 175, "#8993d5");
        rectangle(castleX - 20, 315, 220, 135, "#a2a9e7");

        for (let i = 0; i < 3; i++) {
            const tx = castleX + i * 70;

            rectangle(tx, 240, 38, 70, "#777fbd");

            ctx.fillStyle = "#e9d9ff";
            ctx.beginPath();
            ctx.moveTo(tx - 7, 240);
            ctx.lineTo(tx + 19, 198);
            ctx.lineTo(tx + 45, 240);
            ctx.closePath();
            ctx.fill();

            rectangle(tx + 15, 270, 8, 20, "#fff0b4");
        }

        ctx.fillStyle = "#4b4e85";
        ctx.beginPath();
        ctx.arc(castleX + 88, 450, 30, Math.PI, 0);
        ctx.lineTo(castleX + 118, 450);
        ctx.lineTo(castleX + 58, 450);
        ctx.fill();

        for (let i = 0; i < 10; i++) {
            const x = i * 230 - (camera * 0.22) % 230;
            const y = 405 + (i % 3) * 22;

            ctx.fillStyle = "#b4b9eb";
            ctx.beginPath();
            ctx.ellipse(x + 90, y + 22, 105, 26, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#eeeaff";
            ctx.beginPath();
            ctx.ellipse(x + 70, y, 62, 24, 0, 0, Math.PI * 2);
            ctx.ellipse(x + 112, y - 8, 52, 29, 0, 0, Math.PI * 2);
            ctx.ellipse(x + 145, y + 2, 42, 20, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        for (let i = 0; i < 12; i++) {
            const drift = (time * 9 + i * 185) % 1250;
            const x = drift - 120 - camera * 0.12;
            const y = 135 + (i % 4) * 57;

            drawCloud(x, y, 0.9 + (i % 2) * 0.2);
        }

        for (let i = 0; i < 18; i++) {
            const x = (i * 71 - camera * 0.2) % WIDTH;
            const y = 270 + (i * 29) % 130;

            ctx.fillStyle = "rgba(255,255,255,0.75)";
            ctx.beginPath();
            ctx.arc(x, y + Math.sin(time * 2 + i) * 4, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // WORLD 3: VOLCANO ADVENTURE
    if (currentLevel === 2) {
        const sunX = 775 - camera * 0.04;

        const sunGlow = ctx.createRadialGradient(
            sunX, 125, 20,
            sunX, 125, 145
        );

        sunGlow.addColorStop(0, "rgba(255,210,110,0.7)");
        sunGlow.addColorStop(1, "rgba(255,110,80,0)");

        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(sunX, 125, 145, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffd36b";
        ctx.beginPath();
        ctx.arc(sunX, 125, 49, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff0b0";
        ctx.beginPath();
        ctx.arc(sunX - 12, 111, 13, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < 8; i++) {
            const x = i * 300 - (camera * 0.12) % 300;

            ctx.fillStyle = i % 2 === 0 ? "#84445c" : "#9b4c5a";
            ctx.beginPath();
            ctx.moveTo(x - 50, 465);
            ctx.lineTo(x + 105, 190 + (i % 3) * 30);
            ctx.lineTo(x + 265, 465);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#c16b67";
            ctx.beginPath();
            ctx.moveTo(x + 78, 240 + (i % 3) * 30);
            ctx.lineTo(x + 105, 190 + (i % 3) * 30);
            ctx.lineTo(x + 132, 240 + (i % 3) * 30);
            ctx.closePath();
            ctx.fill();
        }

        for (let i = 0; i < 7; i++) {
            const x = i * 410 - (camera * 0.25) % 410;

            ctx.fillStyle = "#71384c";
            ctx.beginPath();
            ctx.moveTo(x - 60, 470);
            ctx.lineTo(x + 125, 155);
            ctx.lineTo(x + 310, 470);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#a64b50";
            ctx.beginPath();
            ctx.moveTo(x + 85, 224);
            ctx.lineTo(x + 125, 155);
            ctx.lineTo(x + 165, 224);
            ctx.lineTo(x + 145, 238);
            ctx.lineTo(x + 125, 224);
            ctx.lineTo(x + 105, 238);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = "#ff7944";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(x + 125, 225);
            ctx.quadraticCurveTo(x + 140, 295, x + 165, 350);
            ctx.stroke();

            ctx.strokeStyle = "#ffd05b";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + 125, 230);
            ctx.quadraticCurveTo(x + 139, 295, x + 165, 350);
            ctx.stroke();
        }

        for (let i = 0; i < 10; i++) {
            const x = i * 175 - (camera * 0.16) % 175;
            const rise = (time * 10 + i * 38) % 85;

            ctx.fillStyle = "rgba(75,48,65,0.25)";
            ctx.beginPath();
            ctx.arc(x + 65, 150 - rise, 20 + i % 3 * 5, 0, Math.PI * 2);
            ctx.arc(x + 87, 139 - rise, 25, 0, Math.PI * 2);
            ctx.arc(x + 108, 151 - rise, 18, 0, Math.PI * 2);
            ctx.fill();
        }

        for (let i = 0; i < 24; i++) {
            const x = (i * 83 - camera * 0.18) % WIDTH;
            const y = HEIGHT - ((time * (18 + i % 7) + i * 37) % 490);

            ctx.fillStyle = i % 2 === 0
                ? "rgba(255,210,80,0.9)"
                : "rgba(255,105,55,0.85)";

            ctx.beginPath();
            ctx.arc(x, y, 2 + i % 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

function drawPipes() {
    pipes.forEach(pipe => {
        const x = pipe.x - camera;
        if (x < -100 || x > WIDTH + 100) return;

        rectangle(x, pipe.y, pipe.width, pipe.height, "#188d49");
        rectangle(x - 7, pipe.y, pipe.width + 14, 18, "#35c86c");
        rectangle(x + 10, pipe.y + 20, 8, pipe.height - 20, "#66e18a");
        rectangle(x + pipe.width - 13, pipe.y + 20, 5, pipe.height - 20, "#126a39");
        rectangle(x + 5, pipe.y + 18, pipe.width - 10, 5, "#126a39");

        if (pipe.plantHeight > 1 && !pipe.plantDefeated) {
            const rise = pipe.plantHeight;
            const center = x + pipe.width / 2;
            const headY = pipe.y - rise - 25;

            rectangle(center - 5, pipe.y - rise, 10, rise + 5, "#35a94e");
            rectangle(center - 2, pipe.y - rise + 4, 3, rise - 2, "#78db75");

            ctx.fillStyle = "#269b49";
            ctx.beginPath();
            ctx.ellipse(center - 13, pipe.y - rise + 12, 13, 6, -0.5, 0, Math.PI * 2);
            ctx.ellipse(center + 13, pipe.y - rise + 17, 13, 6, 0.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#e94f62";
            ctx.strokeStyle = "#9d344e";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(center, headY, 19, 17, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#ffb3a0";
            ctx.beginPath();
            ctx.arc(center - 8, headY - 8, 4, 0, Math.PI * 2);
            ctx.arc(center + 8, headY - 8, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#fff8e9";
            ctx.fillRect(center - 10, headY - 4, 6, 7);
            ctx.fillRect(center + 4, headY - 4, 6, 7);
            ctx.fillStyle = "#30263a";
            ctx.fillRect(center - 8, headY - 2, 3, 4);
            ctx.fillRect(center + 6, headY - 2, 3, 4);

            ctx.fillStyle = "#54243a";
            ctx.beginPath();
            ctx.ellipse(center, headY + 8, 10, 5, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#fff4dc";
            ctx.beginPath();
            ctx.moveTo(center - 7, headY + 5);
            ctx.lineTo(center - 2, headY + 5);
            ctx.lineTo(center - 4, headY + 10);
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(center + 2, headY + 5);
            ctx.lineTo(center + 7, headY + 5);
            ctx.lineTo(center + 4, headY + 10);
            ctx.fill();
        }
    });
}

function drawBlocks() {
    blocks.forEach(block => {
        if (block.broken) return;

        const x = block.x - camera;
        if (x < -50 || x > WIDTH + 50) return;

        if (!block.special || block.used) {
            rectangle(x, block.y, 42, 42, "#693526");
            rectangle(x + 2, block.y + 2, 38, 38, block.used ? "#9d7968" : "#c87543");
            rectangle(x + 2, block.y + 19, 38, 4, "#693526");
            rectangle(x + 19, block.y + 2, 4, 17, "#693526");
            rectangle(x + 9, block.y + 23, 4, 15, "#693526");
            rectangle(x + 30, block.y + 23, 4, 15, "#693526");
            rectangle(x + 5, block.y + 5, 11, 3, block.used ? "#b99a88" : "#f0a36a");
            rectangle(x + 25, block.y + 25, 10, 3, block.used ? "#b99a88" : "#e18b55");
        } else {
            const blockColor = block.powerupType === "star" ? "#e6a51e" : "#ed75ad";
            const innerColor = block.powerupType === "star" ? "#ffe16b" : "#ffacd0";

            rectangle(x, block.y, 42, 42, blockColor);
            rectangle(x + 4, block.y + 4, 34, 34, innerColor);

            ctx.fillStyle = "#fff6cf";
            ctx.font = "bold 30px monospace";
            ctx.textAlign = "center";
            ctx.fillText("?", x + 21, block.y + 32);
        }
    });
}

function drawCoins() {
    coins.forEach(coin => {
        if (coin.collected) return;

        const x = coin.x - camera;
        if (x < -30 || x > WIDTH + 30) return;

        const y = coin.y + Math.sin(coin.bob) * 5;

        ctx.fillStyle = "#ffdb42";
        ctx.beginPath();
        ctx.ellipse(x, y, 11, 15, 0, 0, Math.PI * 2);
        ctx.fill();

        rectangle(x - 2, y - 9, 4, 18, "#fff3a0");
    });
}

function drawPowerups() {
    powerups.forEach(powerup => {
        const x = powerup.x - camera;
        const y = powerup.y;

        if (x < -50 || x > WIDTH + 50) return;

        if (powerup.type === "star") {
            ctx.save();
            ctx.translate(x + 14, y + 14);
            ctx.rotate(Math.sin(Date.now() / 140) * 0.12);
            ctx.fillStyle = "#ffd83d";
            ctx.strokeStyle = "#fff5b5";
            ctx.lineWidth = 3;
            ctx.beginPath();

            for (let i = 0; i < 10; i++) {
                const radius = i % 2 === 0 ? 14 : 6;
                const angle = -Math.PI / 2 + i * Math.PI / 5;
                const px = Math.cos(angle) * radius;
                const py = Math.sin(angle) * radius;

                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }

            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#54334a";
            ctx.fillRect(-6, -3, 3, 4);
            ctx.fillRect(3, -3, 3, 4);
            ctx.restore();
        } else {
            rectangle(x + 10, y + 14, 10, 14, "#ffe6a3");
            rectangle(x + 7, y + 23, 16, 6, "#e6ad56");

            ctx.fillStyle = "#ff70ad";
            ctx.beginPath();
            ctx.arc(x + 14, y + 13, 14, Math.PI, 0);
            ctx.fill();

            rectangle(x, y + 12, 28, 7, "#ff70ad");
            rectangle(x + 5, y + 5, 6, 6, "#fff0a6");
            rectangle(x + 17, y + 3, 6, 6, "#fff0a6");
            rectangle(x + 8, y + 17, 3, 3, "#54334a");
            rectangle(x + 18, y + 17, 3, 3, "#54334a");
        }
    });
}

/* =========================================
   UPGRADED ANIMATED ENEMIES
========================================= */

function drawEnemy(enemy) {
    if (!enemy.alive) return;

    const x = enemy.x - camera;
    const y = enemy.y;

    if (x < -70 || x > WIDTH + 70) return;

    const time = Date.now() / 100;
    const walk = Math.sin(time * 5 + enemy.phase);
    const bob = Math.sin(time * 3 + enemy.phase) * 3;

    ctx.save();
    ctx.translate(x, y + bob);

    if (enemy.vx < 0) {
        ctx.scale(-1, 1);
    }

    // GREEN MEADOW ENEMY
    if (enemy.type === "meadow") {
        ctx.fillStyle = "#70402f";
        ctx.beginPath();
        ctx.ellipse(-10 + walk * 3, 7, 8, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(10 - walk * 3, 7, 8, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#a85e43";
        ctx.beginPath();
        ctx.ellipse(0, -12, 23, 20, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#75402f";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#f5d5a5";
        ctx.beginPath();
        ctx.ellipse(0, -5, 14, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#f4d69b";
        ctx.beginPath();
        ctx.moveTo(-15, -27);
        ctx.lineTo(-19, -39);
        ctx.lineTo(-7, -29);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(7, -29);
        ctx.lineTo(19, -39);
        ctx.lineTo(15, -26);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.ellipse(-8, -19, 6, 8, 0, 0, Math.PI * 2);
        ctx.ellipse(8, -19, 6, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#342432";
        ctx.beginPath();
        ctx.arc(-6, -18, 2.5, 0, Math.PI * 2);
        ctx.arc(10, -18, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ef9b9e";
        ctx.beginPath();
        ctx.arc(-17, -9, 4, 0, Math.PI * 2);
        ctx.arc(17, -9, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#70402f";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -7, 5, 0.1, Math.PI - 0.1);
        ctx.stroke();
    }

    // CLOUD KINGDOM ENEMY
    else if (enemy.type === "cloud") {
        ctx.fillStyle = "rgba(83, 93, 155, 0.25)";
        ctx.beginPath();
        ctx.ellipse(0, 8, 27, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#d5e4ff";
        ctx.beginPath();
        ctx.ellipse(-26, -12 + walk * 2, 11, 6, -0.4, 0, Math.PI * 2);
        ctx.ellipse(26, -12 - walk * 2, 11, 6, 0.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#8293d8";
        ctx.beginPath();
        ctx.ellipse(0, -10, 26, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fffaff";
        ctx.beginPath();
        ctx.arc(-16, -15, 13, 0, Math.PI * 2);
        ctx.arc(0, -24, 17, 0, Math.PI * 2);
        ctx.arc(17, -15, 13, 0, Math.PI * 2);
        ctx.arc(0, -8, 17, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#383451";
        ctx.beginPath();
        ctx.ellipse(-8, -13, 2.5, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(8, -13, 2.5, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#f5a6c4";
        ctx.beginPath();
        ctx.arc(-17, -5, 4, 0, Math.PI * 2);
        ctx.arc(17, -5, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#a16b9c";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -7, 5, 0.1, Math.PI - 0.1);
        ctx.stroke();

        ctx.fillStyle = "#fff4a8";
        ctx.fillRect(-29, -31 + walk * 2, 4, 4);
        ctx.fillRect(25, -34 - walk * 2, 4, 4);
    }

    // VOLCANO ADVENTURE ENEMY
    else if (enemy.type === "fire") {
        const flicker = Math.sin(time * 8 + enemy.phase) * 5;

        ctx.fillStyle = "#713344";
        ctx.beginPath();
        ctx.ellipse(-11 + walk * 3, 5, 9, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(11 - walk * 3, 5, 9, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ff653f";
        ctx.beginPath();
        ctx.moveTo(-22, -9);
        ctx.quadraticCurveTo(-32, -30 - flicker, -13, -29);
        ctx.quadraticCurveTo(-8, -49 - flicker, 2, -31);
        ctx.quadraticCurveTo(20, -49 + flicker, 18, -27);
        ctx.quadraticCurveTo(34, -17, 22, -5);
        ctx.lineTo(-22, -5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ffb13d";
        ctx.beginPath();
        ctx.moveTo(-12, -9);
        ctx.quadraticCurveTo(-15, -28 - flicker, -2, -25);
        ctx.quadraticCurveTo(8, -40 + flicker, 13, -17);
        ctx.quadraticCurveTo(16, -9, 10, -5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#a93643";
        ctx.beginPath();
        ctx.ellipse(0, -12, 19, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff0bd";
        ctx.beginPath();
        ctx.ellipse(-8, -16, 6, 7, 0, 0, Math.PI * 2);
        ctx.ellipse(8, -16, 6, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#382335";
        ctx.beginPath();
        ctx.arc(-7, -15, 2.5, 0, Math.PI * 2);
        ctx.arc(9, -15, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#57263b";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-14, -25);
        ctx.lineTo(-5, -22);
        ctx.moveTo(5, -22);
        ctx.lineTo(14, -25);
        ctx.stroke();

        ctx.fillStyle = "#54243a";
        ctx.beginPath();
        ctx.ellipse(0, -5, 7, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffd16b";
        ctx.fillRect(-3, -5, 6, 2);
    }

    ctx.restore();
}

function drawGoat() {
    if (goat.invincible > 0 && Math.floor(goat.invincible / 5) % 2 === 0) {
        return;
    }

    const x = goat.x - camera;
    const y = goat.y;

    const moving = Math.abs(goat.vx) > 0.1;
    const jumping = !goat.grounded;
    const dancing = goat.victoryDance;
    const time = Date.now() / 100;

    const walk = moving && !jumping ? Math.sin(time * 1.5) : 0;

    const landingSquash = goat.landTimer > 0
        ? Math.sin((goat.landTimer / 10) * Math.PI) * 0.16
        : 0;

    const danceBounce = dancing
        ? Math.abs(Math.sin(time * 4)) * 7
        : 0;

    const bounce = dancing
        ? danceBounce
        : moving && !jumping
            ? Math.abs(Math.sin(time * 1.5)) * 2
            : 0;

    const bodyTilt = dancing
        ? Math.sin(time * 4) * 0.22
        : jumping
            ? -0.12
            : moving
                ? Math.sin(time * 1.5) * 0.035
                : 0;

    ctx.save();
    ctx.translate(x + goat.width / 2, y + goat.height / 2 + bounce);
    ctx.scale(goat.facing, 1);

    if (goat.big) {
        ctx.scale(1.3, 1.3);
    }

    ctx.rotate(bodyTilt);

    if (landingSquash > 0) {
        ctx.translate(0, 5);
        ctx.scale(1 + landingSquash, 1 - landingSquash);
    }

    ctx.strokeStyle = "#fff5e5";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-15, -1);
    ctx.quadraticCurveTo(-27, -10 + Math.sin(time) * 3, -24, -17);
    ctx.stroke();

    ctx.fillStyle = "#fff5e5";
    ctx.beginPath();
    ctx.arc(-24, -18, 5, 0, Math.PI * 2);
    ctx.fill();

    const legSwing = dancing
        ? Math.sin(time * 4) * 9
        : jumping
            ? 3
            : walk * 5;

    function drawLeg(lx, ly, swing) {
        ctx.strokeStyle = "#fff3df";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";

        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + swing, ly + 13);
        ctx.stroke();

        ctx.fillStyle = "#70503e";
        ctx.beginPath();
        ctx.roundRect(lx + swing - 4, ly + 10, 10, 7, 3);
        ctx.fill();
    }

    drawLeg(-11, 10, jumping ? -4 : legSwing);
    drawLeg(10, 10, jumping ? 4 : -legSwing);

    ctx.fillStyle = "#fff8eb";
    ctx.strokeStyle = "#d9c7a9";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.ellipse(0, 1, 19, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";

    [
        [-12, -7, 7],
        [-2, -11, 8],
        [9, -8, 7],
        [-13, 2, 6],
        [2, -4, 7]
    ].forEach(([fx, fy, size]) => {
        ctx.beginPath();
        ctx.arc(fx, fy, size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.fillStyle = "#fff8eb";
    ctx.strokeStyle = "#d9c7a9";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.ellipse(12, -12, 14, 14, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fff3e3";

    ctx.beginPath();
    ctx.ellipse(1, -20, 5, 11, -0.75, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(24, -20, 5, 11, 0.75, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f5b6bd";

    ctx.beginPath();
    ctx.ellipse(1, -20, 2, 7, -0.75, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(24, -20, 2, 7, 0.75, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#d9b77d";
    ctx.strokeStyle = "#b18b59";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(5, -23);
    ctx.quadraticCurveTo(0, -35, 8, -34);
    ctx.quadraticCurveTo(11, -30, 11, -23);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(17, -23);
    ctx.quadraticCurveTo(19, -35, 26, -32);
    ctx.quadraticCurveTo(26, -27, 22, -21);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";

    ctx.beginPath();
    ctx.arc(8, -24, 7, 0, Math.PI * 2);
    ctx.arc(15, -25, 7, 0, Math.PI * 2);
    ctx.arc(21, -22, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#382c35";
    ctx.beginPath();
    ctx.ellipse(17, -13, 2.3, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(17.7, -14.2, 1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 145, 171, 0.65)";
    ctx.beginPath();
    ctx.ellipse(22, -5, 4, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff0dc";
    ctx.beginPath();
    ctx.ellipse(24, -5, 5, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#b97882";
    ctx.beginPath();
    ctx.ellipse(27, -7, 2.3, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#72515a";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(23, -1);
    ctx.quadraticCurveTo(26, 2, 28, -1);
    ctx.stroke();

    ctx.fillStyle = "#ff5c9e";
    ctx.strokeStyle = "#d83e7d";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(8, -29);
    ctx.quadraticCurveTo(-3, -39, -3, -28);
    ctx.quadraticCurveTo(1, -23, 9, -27);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(10, -29);
    ctx.quadraticCurveTo(19, -40, 21, -29);
    ctx.quadraticCurveTo(17, -23, 10, -27);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffb4d0";
    ctx.beginPath();
    ctx.arc(9, -28, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffd5e5";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(1, -31);
    ctx.quadraticCurveTo(3, -34, 6, -32);
    ctx.stroke();

    ctx.restore();
}

function drawFlag() {
    const x = 2980 - camera;

    rectangle(x, 220, 8, 240, "#eee9d5");
    rectangle(x + 8, 225, 65, 38, "#ff6d9f");
    rectangle(x + 20, 237, 14, 14, "#fff0a6");

    ctx.fillStyle = "#ffe45e";
    ctx.beginPath();
    ctx.arc(x + 4, 214, 10, 0, Math.PI * 2);
    ctx.fill();
}

function drawGround(platform) {
    const x = platform.x - camera;

    if (x + platform.width < 0 || x > WIDTH) return;

    const world = worlds[currentLevel];

    if (platform.type === "ground") {
        rectangle(
            x,
            platform.y,
            platform.width,
            platform.height,
            world.ground
        );

        rectangle(
            x,
            platform.y,
            platform.width,
            12,
            world.grass
        );

        for (let i = 15; i < platform.width; i += 45) {
            rectangle(
                x + i,
                platform.y + 25,
                8,
                5,
                "rgba(50,30,30,0.2)"
            );

            rectangle(
                x + i + 15,
                platform.y + 55,
                5,
                5,
                "rgba(50,30,30,0.2)"
            );
        }
    } else {
        rectangle(
            x,
            platform.y,
            platform.width,
            platform.height,
            world.platform
        );

        rectangle(
            x,
            platform.y,
            platform.width,
            7,
            world.grass
        );

        rectangle(
            x + 5,
            platform.y + 12,
            platform.width - 10,
            4,
            "rgba(60,35,35,0.2)"
        );
    }
}

/* =========================================
   ANIMATED LAVA AND CLOUD HAZARDS
========================================= */

function drawHazards() {
    const time = Date.now();

    hazards.forEach(hazard => {
        const x = hazard.x - camera;

        if (x + hazard.width < 0 || x > WIDTH) return;

        if (hazard.type === "lava") {
            const flow = time / 180;

            rectangle(
                x,
                hazard.y + 5,
                hazard.width,
                hazard.height,
                "#8f202e"
            );

            ctx.beginPath();

            for (let i = 0; i <= hazard.width; i += 6) {
                const waveY =
                    hazard.y +
                    7 +
                    Math.sin(i * 0.075 + flow) * 5 +
                    Math.sin(i * 0.035 - flow * 1.4) * 3;

                if (i === 0) {
                    ctx.moveTo(x + i, waveY);
                } else {
                    ctx.lineTo(x + i, waveY);
                }
            }

            ctx.lineTo(x + hazard.width, hazard.y + hazard.height);
            ctx.lineTo(x, hazard.y + hazard.height);
            ctx.closePath();

            const lavaGradient = ctx.createLinearGradient(
                0,
                hazard.y,
                0,
                hazard.y + hazard.height
            );

            lavaGradient.addColorStop(0, "#ffdc55");
            lavaGradient.addColorStop(0.25, "#ff8438");
            lavaGradient.addColorStop(0.7, "#ed3f32");
            lavaGradient.addColorStop(1, "#a51f35");

            ctx.fillStyle = lavaGradient;
            ctx.fill();

            for (let i = 0; i < 5; i++) {
                const streakWidth = 18 + (i % 3) * 9;
                const travel =
                    (time / (35 + i * 8) + i * 31) %
                    (hazard.width + 50);

                const streakX = x + travel - 25;
                const streakY =
                    hazard.y +
                    12 +
                    Math.sin(time / 220 + i * 2) * 4;

                ctx.fillStyle = i % 2 === 0
                    ? "rgba(255,230,105,0.85)"
                    : "rgba(255,180,65,0.75)";

                ctx.beginPath();
                ctx.ellipse(
                    streakX,
                    streakY,
                    streakWidth / 2,
                    3 + (i % 2) * 2,
                    0,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }

            for (let i = 0; i < 4; i++) {
                const bubbleTravel =
                    (time / (55 + i * 12) + i * 29) %
                    (hazard.width + 20);

                const bubbleX = x + bubbleTravel - 10;
                const bubbleY =
                    hazard.y +
                    19 -
                    ((time / (30 + i * 5) + i * 13) % 15);

                ctx.fillStyle = "rgba(255,220,110,0.8)";
                ctx.beginPath();
                ctx.arc(
                    bubbleX,
                    bubbleY,
                    2 + (i % 2),
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }

            ctx.strokeStyle = "#fff09a";
            ctx.lineWidth = 2;
            ctx.beginPath();

            for (let i = 0; i <= hazard.width; i += 6) {
                const waveY =
                    hazard.y +
                    7 +
                    Math.sin(i * 0.075 + flow) * 5 +
                    Math.sin(i * 0.035 - flow * 1.4) * 3;

                if (i === 0) {
                    ctx.moveTo(x + i, waveY);
                } else {
                    ctx.lineTo(x + i, waveY);
                }
            }

            ctx.stroke();
        }

        if (hazard.type === "cloud") {
            ctx.fillStyle = "#8b91c9";
            ctx.beginPath();

            ctx.ellipse(
                x + hazard.width / 2,
                hazard.y + 12,
                hazard.width / 2,
                12,
                0,
                0,
                Math.PI * 2
            );

            ctx.fill();

            drawCloud(
                x + hazard.width / 2 - 12,
                hazard.y,
                0.45
            );
        }
    });
}

function draw() {
    drawBackground();

    platforms.forEach(drawGround);

    drawHazards();
    drawPipes();
    drawBlocks();
    drawCoins();
    drawPowerups();

    enemies.forEach(drawEnemy);

    drawFlag();
    drawGoat();

    particles.forEach(p => {
        ctx.globalAlpha = p.life / 30;
        rectangle(p.x - camera, p.y, 5, 5, "#fff2a1");
    });

    ctx.globalAlpha = 1;
}

function overlap(a, b) {
    return a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y;
}

function jump() {
    if (!running || !goat.grounded) return;

    goat.vy = -goat.jumpPower;
    goat.grounded = false;
}

function update() {
    if (!running || gameOver) return;

    goat.vx = 0;

    if (keys.left) {
        goat.vx = -goat.speed;
        goat.facing = -1;
    }

    if (keys.right) {
        goat.vx = goat.speed;
        goat.facing = 1;
    }

    goat.x += goat.vx;

    if (goat.x < 0) goat.x = 0;

    const wasGrounded = goat.grounded;

    const previousTop = goat.y;
    const previousBottom = goat.y + goat.height;

    goat.vy += GRAVITY;
    goat.y += goat.vy;
    goat.grounded = false;

    platforms.forEach(platform => {
        const horizontal =
            goat.x + goat.width > platform.x &&
            goat.x < platform.x + platform.width;

        const currentBottom = goat.y + goat.height;

        if (
            horizontal &&
            previousBottom <= platform.y + 8 &&
            currentBottom >= platform.y &&
            goat.vy >= 0
        ) {
            goat.y = platform.y - goat.height;
            goat.vy = 0;
            goat.grounded = true;
        }
    });

    // Pipe plants.
    pipes.forEach(pipe => {
        if (pipe.plantDefeated) {
            pipe.plantHeight = 0;
            return;
        }

        pipe.plantTimer = (pipe.plantTimer + 1) % 300;

        if (pipe.plantTimer < 30) {
            pipe.plantHeight = (pipe.plantTimer / 30) * 48;
        } else if (pipe.plantTimer < 180) {
            pipe.plantHeight = 48;
        } else if (pipe.plantTimer < 210) {
            pipe.plantHeight = ((210 - pipe.plantTimer) / 30) * 48;
        } else {
            pipe.plantHeight = 0;
        }

        if (pipe.plantHeight <= 2) return;

        const plantBox = {
            x: pipe.x + 7,
            y: pipe.y - pipe.plantHeight - 42,
            width: pipe.width - 14,
            height: 42
        };

        const goatBox = {
            x: goat.x,
            y: goat.y,
            width: goat.width,
            height: goat.height
        };

        if (overlap(goatBox, plantBox)) {
            if (goat.vy > 0 && previousBottom <= plantBox.y + 22) {
                pipe.plantDefeated = true;
                pipe.plantHeight = 0;
                goat.y = plantBox.y - goat.height;
                goat.vy = -8;
                goat.grounded = false;
                score += 25;
                updateHUD();
                addParticles(pipe.x + pipe.width / 2, plantBox.y);
            } else if (goat.invincible <= 0) {
                loseLife();
            }
        }
    });

    // Standing on top of pipes.
    pipes.forEach(pipe => {
        const pipeLeft = pipe.x - 7;
        const pipeRight = pipe.x + pipe.width + 7;

        const horizontal =
            goat.x + goat.width > pipeLeft &&
            goat.x < pipeRight;

        const currentBottom = goat.y + goat.height;

        if (
            horizontal &&
            previousBottom <= pipe.y + 8 &&
            currentBottom >= pipe.y &&
            goat.vy >= 0
        ) {
            goat.y = pipe.y - goat.height;
            goat.vy = 0;
            goat.grounded = true;
        }
    });

    /*
       =========================================
       BRICK AND QUESTION BLOCK COLLISIONS
       =========================================
    */

    blocks.forEach(block => {
        if (block.broken) return;

        const blockWidth = 42;
        const blockHeight = 42;
        const blockBottom = block.y + blockHeight;

        const horizontal =
            goat.x + goat.width > block.x &&
            goat.x < block.x + blockWidth;

        if (!horizontal) return;

        const currentBottom = goat.y + goat.height;

        // LAND ON TOP OF THE BLOCK.
        if (
            goat.vy >= 0 &&
            previousBottom <= block.y + 8 &&
            currentBottom >= block.y
        ) {
            goat.y = block.y - goat.height;
            goat.vy = 0;
            goat.grounded = true;
            return;
        }

        // HIT THE UNDERSIDE WHILE JUMPING.
        if (
            goat.vy < 0 &&
            previousTop >= blockBottom - 3 &&
            goat.y <= blockBottom
        ) {
            if (!block.special && goat.big) {
                block.broken = true;

                goat.y = blockBottom;
                goat.vy = 0;

                score += 10;
                updateHUD();

                addParticles(block.x + 20, block.y + 20);
                return;
            }

            if (block.special && !block.used) {
                block.used = true;

                score += 5;

                powerups.push({
                    x: block.x + 7,
                    y: block.y - 30,
                    width: 28,
                    height: 28,
                    vx: 1.5,
                    vy: -3,
                    grounded: false,
                    type: block.powerupType
                });

                updateHUD();
                addParticles(block.x + 20, block.y);
            }

            goat.y = blockBottom;
            goat.vy = 0;
        }
    });

    if (!wasGrounded && goat.grounded) {
        goat.landTimer = 10;
    }

    if (goat.landTimer > 0) {
        goat.landTimer--;
    }

    // Coins.
    coins.forEach(coin => {
        if (coin.collected) return;

        const dx = goat.x + goat.width / 2 - coin.x;
        const dy = goat.y + goat.height / 2 - coin.y;

        if (Math.hypot(dx, dy) < 31) {
            coin.collected = true;
            score += 10;
            updateHUD();
            addParticles(coin.x, coin.y);
        }

        coin.bob += 0.07;
    });

    // Mushroom and star movement and collection.
    powerups.forEach(powerup => {
        powerup.x += powerup.vx;
        powerup.vy += GRAVITY;
        powerup.y += powerup.vy;

        powerup.grounded = false;

        platforms.forEach(platform => {
            const horizontal =
                powerup.x + powerup.width > platform.x &&
                powerup.x < platform.x + platform.width;

            if (
                horizontal &&
                powerup.y + powerup.height >= platform.y &&
                powerup.y + powerup.height - powerup.vy <= platform.y &&
                powerup.vy >= 0
            ) {
                powerup.y = platform.y - powerup.height;
                powerup.vy = 0;
                powerup.grounded = true;
            }
        });

        if (powerup.x < 0 || powerup.x > LEVEL_WIDTH - 20) {
            powerup.vx *= -1;
        }

        const goatBox = {
            x: goat.x,
            y: goat.y,
            width: goat.width,
            height: goat.height
        };

        const powerBox = {
            x: powerup.x,
            y: powerup.y,
            width: powerup.width,
            height: powerup.height
        };

        if (overlap(goatBox, powerBox)) {
            if (powerup.type === "star") {
                goat.invincible = 600;
                score += 100;
            } else if (!goat.big) {
                const bottom = goat.y + goat.height;

                goat.big = true;
                setGoatSize();

                goat.y = bottom - goat.height;
                score += 50;
            }

            updateHUD();
            addParticles(goat.x, goat.y);
            powerup.collected = true;
        }
    });

    powerups = powerups.filter(powerup => !powerup.collected);

    // Enemies.
    enemies.forEach(enemy => {
        if (!enemy.alive) return;

        enemy.x += enemy.vx;

        if (enemy.x < enemy.min || enemy.x > enemy.max) {
            enemy.vx *= -1;
        }

        if (enemy.type === "cloud") {
            enemy.y = enemy.baseY + Math.sin(Date.now() / 260 + enemy.phase) * 17;
        } else if (enemy.type === "fire") {
            enemy.y = enemy.baseY +
                Math.abs(Math.sin(Date.now() / 190 + enemy.phase)) * -13;
        } else {
            enemy.y = enemy.baseY;
        }

        const enemyBox = {
            x: enemy.x - 18,
            y: enemy.y - 28,
            width: 36,
            height: 34
        };

        const goatBox = {
            x: goat.x,
            y: goat.y,
            width: goat.width,
            height: goat.height
        };

        if (overlap(goatBox, enemyBox)) {
            if (goat.vy > 1 && goat.y + goat.height < enemy.y - 5) {
                enemy.alive = false;
                goat.vy = -8;
                score += 20;
                updateHUD();
            } else if (goat.invincible <= 0) {
                loseLife();
            }
        }
    });

    // Lava and cloud hazard collisions.
    hazards.forEach(hazard => {
        const hazardBox = {
            x: hazard.x,
            y: hazard.y,
            width: hazard.width,
            height: hazard.height
        };

        const goatBox = {
            x: goat.x,
            y: goat.y,
            width: goat.width,
            height: goat.height
        };

        if (overlap(goatBox, hazardBox) && goat.invincible <= 0) {
            loseLife();
        }
    });

    if (goat.y > HEIGHT + 100) {
        loseLife();
    }

    if (goat.invincible > 0) {
        goat.invincible--;
    }

    camera = Math.max(0, goat.x - 300);
    camera = Math.min(camera, LEVEL_WIDTH - WIDTH);

    if (goat.x > 2970) {
        finishLevel();
    }

    particles.forEach(p => {
        p.y -= 2;
        p.life--;
    });

    particles = particles.filter(p => p.life > 0);
}

function addParticles(x, y) {
    for (let i = 0; i < 8; i++) {
        particles.push({
            x: x + Math.random() * 25 - 12,
            y: y + Math.random() * 15,
            life: 30
        });
    }
}

function loseLife() {
    if (goat.invincible > 0) return;

    if (goat.big) {
        const bottom = goat.y + goat.height;

        goat.big = false;
        setGoatSize();

        goat.y = bottom - goat.height;
        goat.invincible = 100;

        addParticles(goat.x, goat.y);
        return;
    }

    lives--;
    updateHUD();

    if (lives <= 0) {
        running = false;
        gameOver = true;

        document.getElementById("level-title").textContent = "GAME OVER";

        document.getElementById("level-description").textContent =
            "Don't give up! Your goat believes in you.";

        document.getElementById("next-level-button").textContent = "TRY AGAIN";

        levelScreen.classList.remove("hidden");
        return;
    }

    goat.x = Math.max(100, goat.x - 120);
    goat.y = 350;
    goat.vy = 0;
    goat.invincible = 100;
}

function finishLevel() {
    if (!running) return;

    running = false;
    goat.victoryDance = true;
    goat.vx = 0;
    goat.vy = 0;

    setTimeout(() => {
        goat.victoryDance = false;

        if (currentLevel === worlds.length - 1) {
            victoryScreen.classList.remove("hidden");
            return;
        }

        document.getElementById("level-title").textContent =
            worlds[currentLevel].title + " COMPLETE!";

        document.getElementById("level-description").textContent =
            "Great job! Ready for your next adventure?";

        document.getElementById("next-level-button").textContent = "NEXT WORLD";

        levelScreen.classList.remove("hidden");
    }, 2000);
}

function startGame() {
    score = 0;
    lives = 3;
    currentLevel = 0;

    startScreen.classList.add("hidden");
    levelScreen.classList.add("hidden");
    victoryScreen.classList.add("hidden");

    makeLevel();
    running = true;
}

function nextLevel() {
    if (gameOver) {
        score = 0;
        lives = 3;
        currentLevel = 0;
    } else {
        currentLevel++;
    }

    levelScreen.classList.add("hidden");
    makeLevel();
    running = true;
}

function playAgain() {
    victoryScreen.classList.add("hidden");
    startGame();
}

// Keyboard controls.
window.addEventListener("keydown", e => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key)) {
        e.preventDefault();
    }

    if (e.key === "ArrowLeft" || e.key === "a") keys.left = true;
    if (e.key === "ArrowRight" || e.key === "d") keys.right = true;

    if (
        (e.key === " " || e.key === "ArrowUp" || e.key === "w") &&
        !keys.jump
    ) {
        keys.jump = true;
        jump();
    }
});

window.addEventListener("keyup", e => {
    if (e.key === "ArrowLeft" || e.key === "a") keys.left = false;
    if (e.key === "ArrowRight" || e.key === "d") keys.right = false;

    if (e.key === " " || e.key === "ArrowUp" || e.key === "w") {
        keys.jump = false;
    }
});

// Mobile controls.
function holdButton(id, key) {
    const button = document.getElementById(id);

    button.addEventListener("pointerdown", e => {
        e.preventDefault();
        keys[key] = true;

        if (key === "jump") jump();
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(event => {
        button.addEventListener(event, e => {
            e.preventDefault();
            keys[key] = false;
        });
    });
}

holdButton("left-button", "left");
holdButton("right-button", "right");
holdButton("jump-button", "jump");

document.getElementById("start-button").addEventListener("click", startGame);
document.getElementById("next-level-button").addEventListener("click", nextLevel);
document.getElementById("play-again-button").addEventListener("click", playAgain);

makeLevel();

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();