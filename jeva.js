const canvasStyles = getComputedStyle(canvas);
const p1Skin = canvasStyles.getPropertyValue("--p1-skin").trim()
    || canvasStyles.getPropertyValue("--skin-color").trim()
    || "#502a0f";
const p2Skin = canvasStyles.getPropertyValue("--p2-skin").trim()
    || canvasStyles.getPropertyValue("--skin-color").trim()
    || "#502a0f";


const player1 = {
    // ...
    skinColor: p1Skin,
    // ...
};

const player2 = {
    // ...
    skinColor: p2Skin,
    // ...
};