document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("svgContainer");
  if (!container) return;

  const svgNS = "http://www.w3.org/2000/svg";

  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("id", "travelSvg");
  svg.setAttribute("viewBox", "0 0 900 220");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Destinații Europa");
  svg.style.display = "block";
  svg.style.margin = "20px auto";

  const info = document.createElement("p");
  info.id = "svgInfo";
  info.style.fontStyle = "italic";
  info.style.marginTop = "8px";
  info.textContent = "Apasa pe o tara.";

  svg.addEventListener("click", () => {
    info.textContent = "N-ai dat click pe nod. Mai incearca o data!";
  });

  const line = document.createElementNS(svgNS, "line");
  line.setAttribute("x1", "120");
  line.setAttribute("y1", "110");
  line.setAttribute("x2", "780");
  line.setAttribute("y2", "110");
  line.setAttribute("stroke", "rgba(115,2,66,0.6)");
  line.setAttribute("stroke-width", "6");
  svg.appendChild(line);

  const nodes = [
    { x: 250, label: "Italia", link: "italia.html" },
    { x: 450, label: "Spania", link: "spania.html" },
    { x: 650, label: "Franța", link: "franta.html" }
  ];

  nodes.forEach(n => {
    const g = document.createElementNS(svgNS, "g");
    g.classList.add("node");
    g.style.cursor = "pointer";

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", n.x);
    circle.setAttribute("cy", "110");
    circle.setAttribute("r", "32");

    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("x", n.x);
    text.setAttribute("y", "118");
    text.setAttribute("text-anchor", "middle");
    text.textContent = n.label;

    g.addEventListener("click", (e) => {
      e.stopPropagation();
      info.textContent = `Ai ales: ${n.label}`;
      window.location.href = n.link;
    });

    g.appendChild(circle);
    g.appendChild(text);
    svg.appendChild(g);
  });

  container.appendChild(svg);
  container.appendChild(info);
});

