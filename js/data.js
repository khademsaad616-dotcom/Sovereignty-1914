const GAME_DATA = {
    playerNation: "German Empire",
    flag: "🇩🇪",
    day: 1,
    month: "Jan",
    year: 1914,
    resources: {
        money: 10000,
        grain: 5000,
        iron: 3000,
        oil: 2000
    },
    provinces: [
        { id: 1, name: "Berlin", owner: "German Empire", color: "#4a5568", x: 320, y: 180, radius: 35, morale: 90, troops: 25, fort: false },
        { id: 2, name: "Rhineland", owner: "German Empire", color: "#4a5568", x: 250, y: 210, radius: 30, morale: 85, troops: 20, fort: false },
        { id: 3, name: "Paris", owner: "French Republic", color: "#3182ce", x: 180, y: 240, radius: 35, morale: 88, troops: 22, fort: false },
        { id: 4, name: "Alsace-Lorraine", owner: "Neutral", color: "#718096", x: 220, y: 250, radius: 25, morale: 70, troops: 10, fort: false },
        { id: 5, name: "Vienna", owner: "Austria-Hungary", color: "#d69e2e", x: 370, y: 250, radius: 34, morale: 80, troops: 18, fort: false },
        { id: 6, name: "Warsaw", owner: "Russian Empire", color: "#2f855a", x: 430, y: 180, radius: 36, morale: 75, troops: 30, fort: false }
    ]
};
