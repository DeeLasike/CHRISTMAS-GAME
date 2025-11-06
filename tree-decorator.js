// Christmas Tree Decorator Game
// Drag and drop ornaments, lights, and a star to decorate the tree!

const canvas = document.getElementById('treeCanvas');
const ctx = canvas.getContext('2d');

const tree = { x: 240, y: 120, width: 120, height: 320 };
const ornaments = [
    { x: 60, y: 500, color: '#e63946', radius: 18, dragging: false },
    { x: 120, y: 500, color: '#f7b731', radius: 18, dragging: false },
    { x: 180, y: 500, color: '#38ada9', radius: 18, dragging: false },
    { x: 240, y: 500, color: '#b53471', radius: 18, dragging: false },
    { x: 300, y: 500, color: '#00b894', radius: 18, dragging: false },
    { x: 360, y: 500, color: '#e17055', radius: 18, dragging: false }
];
const star = { x: 240, y: 60, size: 32, dragging: false, placed: false };
let draggingItem = null;
let offsetX = 0, offsetY = 0;

function drawTree() {
    ctx.save();
    ctx.fillStyle = '#145a32';
    ctx.beginPath();
    ctx.moveTo(tree.x, tree.y);
    ctx.lineTo(tree.x - tree.width / 2, tree.y + tree.height);
    ctx.lineTo(tree.x + tree.width / 2, tree.y + tree.height);
    ctx.closePath();
    ctx.fill();
    // Trunk
    ctx.fillStyle = '#8d5524';
    ctx.fillRect(tree.x - 18, tree.y + tree.height, 36, 40);
    ctx.restore();
}

function drawOrnaments() {
    ornaments.forEach(o => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.radius, 0, Math.PI * 2);
        ctx.fillStyle = o.color;
        ctx.shadowColor = '#fff';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
    });
}

function drawStar() {
    ctx.save();
    ctx.translate(star.x, star.y);
    ctx.rotate(-Math.PI / 2);
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        ctx.lineTo(0, -star.size);
        ctx.translate(0, -star.size);
        ctx.rotate((Math.PI * 2) / 10);
        ctx.lineTo(0, star.size);
        ctx.translate(0, star.size);
        ctx.rotate(-((Math.PI * 6) / 10));
    }
    ctx.closePath();
    ctx.fillStyle = '#fff700';
    ctx.shadowColor = '#fff';
    ctx.shadowBlur = 16;
    ctx.fill();
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawTree();
    drawOrnaments();
    drawStar();
}

draw();

canvas.addEventListener('mousedown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    // Ornaments
    for (let o of ornaments) {
        if (Math.hypot(mx - o.x, my - o.y) < o.radius) {
            draggingItem = o;
            o.dragging = true;
            offsetX = mx - o.x;
            offsetY = my - o.y;
            return;
        }
    }
    // Star
    if (
        mx > star.x - star.size && mx < star.x + star.size &&
        my > star.y - star.size && my < star.y + star.size
    ) {
        draggingItem = star;
        star.dragging = true;
        offsetX = mx - star.x;
        offsetY = my - star.y;
    }
});

canvas.addEventListener('mousemove', (e) => {
    if (!draggingItem) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    draggingItem.x = mx - offsetX;
    draggingItem.y = my - offsetY;
    draw();
});

canvas.addEventListener('mouseup', (e) => {
    if (draggingItem) {
        draggingItem.dragging = false;
        draggingItem = null;
        draw();
    }
});

canvas.addEventListener('mouseleave', () => {
    if (draggingItem) {
        draggingItem.dragging = false;
        draggingItem = null;
        draw();
    }
});
