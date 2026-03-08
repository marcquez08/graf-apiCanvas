function drawAll() {
    draw_Cuadrado("c1");
    draw_Rectangulo("c2");
    draw_Triangulo("c3");
    draw_HappyFace("c4");
    draw_Linea("c5");
    draw_Arco("c6");
    draw_Bezier("c7");
    draw_Cuadratica("c8");
    draw_mixto("c9");
}

// Cuadrado
function draw_Cuadrado(id) {
    const ctx = document.getElementById(id).getContext("2d");
    ctx.fillStyle = "chartreuse";
    ctx.fillRect(50, 50, 100, 100);
    ctx.clearRect(70, 70, 60, 60);
    ctx.strokeRect(75, 75, 50, 50);
}

// Rectangulo
function draw_Rectangulo(id) {
    const ctx = document.getElementById(id).getContext("2d");
    ctx.fillStyle = "firebrick";
    ctx.fillRect(10, 40, 180, 120);
    ctx.clearRect(55, 70, 90, 60);
    ctx.strokeRect(70, 80, 60, 40);
}

// Triangulo
function draw_Triangulo(id) {
    const ctx = document.getElementById(id).getContext("2d");
    ctx.fillStyle = "dodgerblue";
    ctx.beginPath();
    ctx.moveTo(100,50);
    ctx.lineTo(25, 150);
    ctx.lineTo(175, 150);
    ctx.fill(); 
}

// Happy Face
function draw_HappyFace(id) {
    const ctx = document.getElementById(id).getContext("2d");
    ctx.fillStyle = "gold";
    ctx.beginPath();
    ctx.arc(100, 100, 50, 0, Math.PI * 2, true); // Círculo externo
    ctx.fill();
    ctx.fillStyle = "lightcoral";
    ctx.beginPath();
    ctx.moveTo(135, 100);
    ctx.arc(100, 100, 35, 0, Math.PI, false); // Boca (en el sentido de las agujas del reloj)
    ctx.lineTo(135, 100);
    ctx.fill();
    ctx.fillStyle = "maroon";
    ctx.beginPath();
    ctx.moveTo(90, 90);
    ctx.arc(85, 90, 5, 0, Math.PI * 2, true); // Ojo izquierdo
    ctx.fill();
    ctx.fillStyle = "maroon";
    ctx.beginPath();
    ctx.moveTo(120, 90);
    ctx.arc(115, 90, 5, 0, Math.PI * 2, true); // Ojo derecho
    ctx.fill();
}

// Lineas
function draw_Linea(id) {
    const ctx = document.getElementById(id).getContext("2d");
    ctx.strokeStyle = "midnightblue"

    ctx.beginPath();
    ctx.moveTo(66, 33);
    ctx.lineTo(66, 155);
    ctx.moveTo(122, 33);
    ctx.lineTo(122, 155);

    ctx.moveTo(33, 66);
    ctx.lineTo(155, 66);
    ctx.moveTo(33, 122);
    ctx.lineTo(155, 122);

    ctx.stroke();
}

// Arco
function draw_Arco(id) {
    const ctx = document.getElementById(id).getContext("2d");
    ctx.strokeStyle = "darkred";
    ctx.beginPath();
    ctx.arc(100, 100, 70, 0, Math.PI);
    ctx.stroke();
}

// Curva Bézier
function draw_Bezier(id) {
    const ctx = document.getElementById(id).getContext("2d");
    ctx.strokeStyle = "darkgoldenrod";
    ctx.beginPath();
    ctx.moveTo(20, 150);
    ctx.bezierCurveTo(80, 20, 120, 180, 180, 50);
    ctx.stroke();
}

// Curva Cuadrática
function draw_Cuadratica(id) {
    const ctx = document.getElementById(id).getContext("2d");
    ctx.strokeStyle = "darkgreen";
    ctx.beginPath();
    ctx.moveTo(20, 150);
    ctx.quadraticCurveTo(100, 20, 180, 150);
    ctx.stroke();
}

// Mixto
function draw_mixto(id) {
    const ctx = document.getElementById(id).getContext("2d");

    // ===== CIELO =====
    ctx.fillStyle = "skyblue";
    ctx.fillRect(0, 0, 200, 200);

    // ===== SOL =====
    ctx.fillStyle = "gold";
    ctx.beginPath();
    ctx.arc(160, 40, 20, 0, Math.PI * 2);
    ctx.fill();

    // ===== MONTAÑAS =====
    ctx.fillStyle = "slategray";
    ctx.beginPath();
    ctx.moveTo(20, 140);
    ctx.lineTo(80, 60);
    ctx.lineTo(140, 140);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "dimgray";
    ctx.beginPath();
    ctx.moveTo(80, 140);
    ctx.lineTo(140, 80);
    ctx.lineTo(200, 140);
    ctx.closePath();
    ctx.fill();

    // ===== SUELO =====
    ctx.fillStyle = "forestgreen";
    ctx.fillRect(0, 140, 200, 60);

    // ===== TRONCO DEL ÁRBOL =====
    ctx.fillStyle = "saddlebrown";
    ctx.fillRect(30, 110, 10, 30);

    // ===== COPA DEL ÁRBOL =====
    ctx.fillStyle = "darkgreen";
    ctx.beginPath();
    ctx.arc(35, 100, 20, 0, Math.PI * 2);
    ctx.fill();
}