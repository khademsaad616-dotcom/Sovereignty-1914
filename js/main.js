function updateUI() {
    document.getElementById("nation-flag").textContent = GAME_DATA.flag;
    document.getElementById("nation-name").textContent = GAME_DATA.playerNation;
    document.getElementById("game-date").textContent = `Day ${GAME_DATA.day} | ${GAME_DATA.month} ${GAME_DATA.year}`;

    document.getElementById("res-money").textContent = GAME_DATA.resources.money.toLocaleString();
    document.getElementById("res-grain").textContent = GAME_DATA.resources.grain.toLocaleString();
    document.getElementById("res-iron").textContent = GAME_DATA.resources.iron.toLocaleString();
    document.getElementById("res-oil").textContent = GAME_DATA.resources.oil.toLocaleString();
}

function openProvincePanel(prov) {
    document.getElementById("prov-name").textContent = prov.name;
    document.getElementById("prov-owner").textContent = prov.owner;
    document.getElementById("prov-morale").textContent = `${prov.morale}%`;
    document.getElementById("prov-troops").textContent = prov.troops;
    document.getElementById("province-panel").classList.remove("hidden");
}

document.getElementById("close-prov-panel").addEventListener("click", () => {
    document.getElementById("province-panel").classList.add("hidden");
    selectedProvince = null;
    drawMap();
});

document.getElementById("btn-recruit").addEventListener("click", () => {
    if (!selectedProvince || selectedProvince.owner !== GAME_DATA.playerNation) {
        alert("You can only recruit in your own provinces!");
        return;
    }
    if (instantBuildActive || (GAME_DATA.resources.money >= 500 && GAME_DATA.resources.grain >= 200)) {
        if (!instantBuildActive) {
            GAME_DATA.resources.money -= 500;
            GAME_DATA.resources.grain -= 200;
        }
        selectedProvince.troops += 5;
        updateUI();
        openProvincePanel(selectedProvince);
        drawMap();
    } else {
        alert("Not enough Money (500) or Grain (200)!");
    }
});

document.getElementById("btn-build-fort").addEventListener("click", () => {
    if (!selectedProvince || selectedProvince.owner !== GAME_DATA.playerNation) {
        alert("You can only build in your own provinces!");
        return;
    }
    if (selectedProvince.fort) {
        alert("Fortress already built here!");
        return;
    }
    if (instantBuildActive || (GAME_DATA.resources.money >= 1000 && GAME_DATA.resources.iron >= 500)) {
        if (!instantBuildActive) {
            GAME_DATA.resources.money -= 1000;
            GAME_DATA.resources.iron -= 500;
        }
        selectedProvince.fort = true;
        updateUI();
        drawMap();
    } else {
        alert("Not enough Money (1000) or Iron (500)!");
    }
});

document.getElementById("btn-move-troops").addEventListener("click", () => {
    if (!selectedProvince || selectedProvince.owner !== GAME_DATA.playerNation) {
        alert("Select your own province first!");
        return;
    }
    const targetName = prompt("Enter target province name (e.g., Alsace-Lorraine, Paris):");
    if (!targetName) return;

    const target = GAME_DATA.provinces.find(p => p.name.toLowerCase() === targetName.toLowerCase());
    if (!target) {
        alert("Province not found!");
        return;
    }
    if (selectedProvince.troops <= 5) {
        alert("Need more than 5 troops to launch an attack!");
        return;
    }

    const attackForce = selectedProvince.troops - 5;
    selectedProvince.troops = 5;

    if (target.owner === GAME_DATA.playerNation) {
        target.troops += attackForce;
    } else {
        const defenseBonus = target.fort ? 1.5 : 1;
        const effectiveDefense = Math.floor(target.troops * defenseBonus);
        if (attackForce > effectiveDefense) {
            target.owner = GAME_DATA.playerNation;
            target.color = "#4a5568";
            target.troops = attackForce - effectiveDefense;
            target.morale = 60;
            alert(`Victory! Captured ${target.name}!`);
        } else {
            target.troops = Math.max(1, Math.floor((effectiveDefense - attackForce) / defenseBonus));
            alert(`Attack Repelled at ${target.name}!`);
        }
    }
    openProvincePanel(selectedProvince);
    drawMap();
});

document.getElementById("nav-next-turn").addEventListener("click", () => {
    GAME_DATA.day += 1;
    const ownedCount = GAME_DATA.provinces.filter(p => p.owner === GAME_DATA.playerNation).length;
    GAME_DATA.resources.money += ownedCount * 400;
    GAME_DATA.resources.grain += ownedCount * 250;
    GAME_DATA.resources.iron += ownedCount * 150;
    GAME_DATA.resources.oil += ownedCount * 100;
    updateUI();
});

document.getElementById("nav-diplomacy").addEventListener("click", () => {
    alert("Diplomacy: At War with French Republic & Russian Empire. Allied with Austria-Hungary.");
});

document.getElementById("nav-research").addEventListener("click", () => {
    alert("Research Tree: Trench Warfare (Unlocked), Artillery Tech (In Progress).");
});

window.onload = () => {
    updateUI();
    resizeCanvas();
};
