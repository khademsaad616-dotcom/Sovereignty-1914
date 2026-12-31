const canvas = document.getElementById("world-map");
const ctx = canvas.getContext("2d");
let selectedProvince = null;

function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    drawMap();
}

function drawMap() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#1a2634";
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    GAME_DATA.provinces.forEach(prov => {
        ctx.beginPath();
        ctx.arc(prov.x, prov.y, prov.radius, 0, Math.PI * 2);
        ctx.fillStyle = prov.color;
        ctx.fill();

        if (selectedProvince && selectedProvince.id === prov.id) {
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#f6ad55";
        } else {
            ctx.lineWidth = 2;
            ctx.strokeStyle = "#e2e8f0";
        }
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 12px Segoe UI";
        ctx.textAlign = "center";
        ctx.fillText(prov.name, prov.x, prov.y - 5);

        ctx.fillStyle = "#fbd38d";
        ctx.font = "11px Segoe UI";
        ctx.fillText(`🪖 ${prov.troops}${prov.fort ? " 🏰" : ""}`, prov.x, prov.y + 12);
    });
}

canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    let clicked = null;
    GAME_DATA.provinces.forEach(prov => {
        const dist = Math.hypot(clickX - prov.x, clickY - prov.y);
        if (dist <= prov.radius) {
            clicked = prov;
        }
    });

    if (clicked) {
        selectedProvince = clicked;
        openProvincePanel(clicked);
    } else {
        selectedProvince = null;
        document.getElementById("province-panel").classList.add("hidden");
    }
    drawMap();
});

window.addEventListener("resize", resizeCanvas);
