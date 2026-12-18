const canvas = document.getElementById("bouquet");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 900;

const symbols = "01{}[]<>/+=*#%";

const colors = [
    "#ffb6cc",
    "#ff80aa",
    "#e94d83",
    "#ffd0df",
    "#c92f68",
    "#f7a4bf"
];

const flowerPositions = [
    [190, 270],
    [300, 220],
    [410, 270],
    [155, 390],
    [300, 370],
    [445, 390]
];

let flowers = [];
let floatingSymbols = [];
let startTime = Date.now();

// إنشاء لون عشوائي
function randomColor() {
    return colors[
        Math.floor(Math.random() * colors.length)
    ];
}

// إنشاء زهرة توليب
function createTulip(cx, cy) {

    let particles = [];

    for (let i = 0; i < 1800; i++) {

        let x = Math.random() * 2 - 1;
        let y = Math.random() * 150 - 95;

        let top = -75 - 20 * Math.cos(3 * Math.PI * x);
        let bottom = 48 - 20 * Math.abs(x);

        if (y > top && y < bottom) {

            let px = cx + x * 57;
            let py = cy + y;

            particles.push({

                x: px,
                y: py,

                startX: Math.random() * 600,
                startY: Math.random() * 900,

                progress: 0,
                delay: Math.random() * 0.7,

                symbol: symbols[
                    Math.floor(Math.random() * symbols.length)
                ],

                color: randomColor(),
                size: 8 + Math.random() * 5,
                phase: Math.random() * 10,
                speed: 0.5 + Math.random() * 1.5

            });
        }
    }

    return particles;
}

// إنشاء الباقة
function createBouquet() {

    flowerPositions.forEach(position => {

        flowers.push(
            createTulip(position[0], position[1])
        );

    });

}

// رسم السيقان
function drawStems() {

    flowerPositions.forEach(position => {

        let [x, y] = position;

        ctx.beginPath();
        ctx.moveTo(x, y + 35);

        ctx.quadraticCurveTo(
            x - 10,
            560,
            300,
            730
        );

        ctx.strokeStyle = "#43864a";
        ctx.lineWidth = 6;
        ctx.stroke();

    });

}

// رسم الأوراق
function drawLeaves() {

    const leaves = [
        [235, 580, -0.5],
        [360, 610, 0.5],
        [275, 650, -0.3],
        [390, 560, 0.7]
    ];

    leaves.forEach(leaf => {

        ctx.save();

        ctx.translate(leaf[0], leaf[1]);
        ctx.rotate(leaf[2]);

        ctx.beginPath();

        ctx.ellipse(
            0, 0, 65, 17,
            0, 0, Math.PI * 2
        );

        ctx.fillStyle = "#376c3d";
        ctx.fill();

        ctx.strokeStyle = "#75a85b";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();

    });

}

// غلاف الباقة والربطة
function drawWrapper() {

    ctx.beginPath();

    ctx.moveTo(75, 440);
    ctx.lineTo(300, 790);
    ctx.lineTo(525, 440);

    ctx.quadraticCurveTo(480, 690, 300, 820);
    ctx.quadraticCurveTo(120, 690, 75, 440);

    ctx.closePath();

    let gradient = ctx.createLinearGradient(
        100, 450, 500, 800
    );

    gradient.addColorStop(0, "#806153");
    gradient.addColorStop(0.5, "#d2ad9a");
    gradient.addColorStop(1, "#755346");

    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = "#e1c4b3";
    ctx.lineWidth = 4;
    ctx.stroke();

    // جسم الربطة
    ctx.beginPath();

    ctx.ellipse(
        300, 755, 85, 28,
        0, 0, Math.PI * 2
    );

    ctx.fillStyle = "#e77da3";
    ctx.fill();

    // طرفا الربطة
    ctx.beginPath();
    ctx.moveTo(260, 765);
    ctx.lineTo(220, 850);
    ctx.lineTo(290, 790);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(340, 765);
    ctx.lineTo(380, 850);
    ctx.lineTo(310, 790);
    ctx.fill();

}

// رموز متطايرة
function createFloatingSymbols() {

    for (let i = 0; i < 90; i++) {

        floatingSymbols.push({

            x: Math.random() * 600,
            y: Math.random() * 900,

            speed: 0.3 + Math.random(),

            symbol: symbols[
                Math.floor(Math.random() * symbols.length)
            ],

            opacity: 0.2 + Math.random() * 0.6

        });

    }

}

// رسم الرموز المتطايرة
function drawFloatingSymbols() {

    floatingSymbols.forEach(p => {

        p.y -= p.speed;

        if (p.y < 0) {
            p.y = 900;
            p.x = Math.random() * 600;
        }

        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "#e99bb5";
        ctx.font = "12px monospace";

        ctx.fillText(p.symbol, p.x, p.y);

    });

    ctx.globalAlpha = 1;

}

// تجميع الرموز ورسم الورود
function drawFlowers() {

    flowers.forEach(flower => {

        flower.forEach(p => {

            let elapsed = (Date.now() - startTime) / 1000;

            let amount = Math.max(
                0,
                Math.min(1, (elapsed - p.delay) / 4)
            );

            // حركة الرموز من مكانها إلى الوردة
            let x = p.startX +
                (p.x - p.startX) * amount;

            let y = p.startY +
                (p.y - p.startY) * amount;

            let movement = Math.sin(
                Date.now() * 0.002 * p.speed + p.phase
            ) * 2;

            ctx.globalAlpha = amount;

            ctx.fillStyle = p.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = p.color;

            ctx.font = p.size + "px monospace";

            ctx.fillText(
                p.symbol,
                x,
                y + movement
            );

        });

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}
function drawLetter() {

    ctx.save();

    ctx.textAlign = "center";
    ctx.font = "bold 55px Georgia";

    ctx.shadowBlur = 25;
    ctx.shadowColor = "#ff80aa";

    ctx.fillStyle = "#ffb6cc";

    ctx.fillText("M", 300, 885);

    ctx.restore();

}

// تشغيل الحركة
function animate() {

    ctx.fillStyle = "#080706";
    ctx.fillRect(0, 0, 600, 900);

    drawStems();
    drawLeaves();
    drawWrapper();

    drawFlowers();
    drawFloatingSymbols();
    drawLetter();

    requestAnimationFrame(animate);

}

// تشغيل المشروع
createBouquet();
createFloatingSymbols();
animate();