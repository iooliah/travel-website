document.addEventListener("DOMContentLoaded", () =>{

  document.querySelectorAll("#travelSvg .node").forEach(node => {
    node.addEventListener("click", () => {
      const link = node.getAttribute("data-link");
      window.location.href = link;
    });
  });

  const canvas = document.getElementById("travelCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const points = [
    { x: 120, y: 110, label: "Acasă" },
    { x: 250, y: 110, label: "Italia" },
    { x: 450, y: 110, label: "Spania" },
    { x: 650, y: 110, label: "Franța" },
    { x: 780, y: 110, label: "Final" },
  ];

  let t = 0; 

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(115,2,66,0.35)";
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    ctx.stroke();

    points.forEach(p => {
      ctx.fillStyle = "rgba(245,151,186,0.35)";
      ctx.strokeStyle = "rgba(115,2,66,0.55)";
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "rgb(115,2,66)";
      ctx.font = "16px serif";
      ctx.textAlign = "center";
      ctx.fillText(p.label, p.x, p.y + 45);
    });

    const totalSegments = points.length - 1;
    const pos = t * totalSegments;
    const seg = Math.min(totalSegments - 1, Math.floor(pos));
    const localT = pos - seg;

    const x = points[seg].x + (points[seg + 1].x - points[seg].x) * localT;
    const y = points[seg].y + (points[seg + 1].y - points[seg].y) * localT;

    ctx.fillStyle = "rgb(115,2,66)";
    ctx.beginPath();
    ctx.moveTo(x + 12, y);
    ctx.lineTo(x - 10, y - 8);
    ctx.lineTo(x - 10, y + 8);
    ctx.closePath();
    ctx.fill();
  }


  setInterval(() => {
    t += 0.01;
    if (t > 1) t = 0;
    draw();
  }, 40);

  draw();
}  ) ;
