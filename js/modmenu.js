const modMenu = document.getElementById("mod-menu");
let instantBuildActive = false;

document.getElementById("btn-mod-toggle").addEventListener("click", () => {
    modMenu.classList.remove("hidden");
});

document.getElementById("close-mod-menu").addEventListener("click", () => {
    modMenu.classList.add("hidden");
});

document.getElementById("mod-add-resources").addEventListener("click", () => {
    GAME_DATA.resources.money += 50000;
    GAME_DATA.resources.grain += 50000;
    GAME_DATA.resources.iron += 50000;
    GAME_DATA.resources.oil += 50000;
    updateUI();
    alert("MOD: +50,000 Resources Added!");
});

document.getElementById("mod-instant-build").addEventListener("click", () => {
    instantBuildActive = !instantBuildActive;
    alert(`MOD: Instant & Free Build ${instantBuildActive ? "ON" : "OFF"}`);
});

document.getElementById("mod-god-morale").addEventListener("click", () => {
    GAME_DATA.provinces.forEach(p => {
        if (p.owner === GAME_DATA.playerNation) p.morale = 100;
    });
    if (selectedProvince) openProvincePanel(selectedProvince);
    alert("MOD: All Your Provinces Now Have 100% Morale!");
});

document.getElementById("mod-fog-of-war").addEventListener("click", () => {
    alert("MOD: Full Map Intelligence Unlocked!");
});
