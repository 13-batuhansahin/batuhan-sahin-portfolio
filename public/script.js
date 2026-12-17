const canvas = document.getElementById("art");
const ctx = canvas.getContext("2d");

ctx.translate(400, 400);
ctx.strokeStyle = "#2455d6";
ctx.lineWidth = 1.6;

for (let i = 0; i < 64; i++) {

    const t = i * Math.PI / 32;

    ctx.beginPath();

    ctx.ellipse(
        144 * Math.cos(t),
        144 * Math.sin(t),
        224,
        109,
        t + 0.65 * Math.sin(3 * t),
        0,
        Math.PI * 2
    );

    ctx.stroke();
}

const button = document.getElementById("testBtn");
const mesaj = document.getElementById("mesaj");

button.addEventListener("click", () => {
    mesaj.textContent = "JavaScript başarıyla çalışıyor.";
});