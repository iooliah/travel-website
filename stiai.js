window.onload = function () {
  const container = document.getElementById("stiai");
  if (!container) return;

  const questionText = "Spania are cel mai mare număr de baruri pe cap de locuitor din Europa.";
  const storageKey = "stiai-spania";

  const title = document.createElement("h2");
  title.textContent = "Știai că…?";

  const p = document.createElement("p");
  p.textContent = questionText;

  const form = document.createElement("form");

  const labelDa = document.createElement("label");
  const radioDa = document.createElement("input");
  radioDa.type = "radio";
  radioDa.name = "raspuns";
  radioDa.value = "da";
  labelDa.append(radioDa, document.createTextNode(" Da"));

  const labelNu = document.createElement("label");
  const radioNu = document.createElement("input");
  radioNu.type = "radio";
  radioNu.name = "raspuns";
  radioNu.value = "nu";
  labelNu.append(radioNu, document.createTextNode(" Nu"));

  labelDa.style.marginRight = "15px";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "Salvează";

  const msg = document.createElement("span");
  msg.style.marginLeft = "10px";
  msg.style.fontStyle = "italic";

  form.append(labelDa, labelNu, btn, msg);
  container.append(title, p, form);

  const saved = localStorage.getItem(storageKey);
  if (saved === "da") radioDa.checked = true;
  if (saved === "nu") radioNu.checked = true;


  btn.addEventListener("click", () => {
    if (radioDa.checked) {
      localStorage.setItem(storageKey, "da");
      msg.textContent = "Răspuns salvat";
    } else if (radioNu.checked) {
      localStorage.setItem(storageKey, "nu");
      msg.textContent = "Răspuns salvat";
    } else {
      msg.textContent = "Alege Da sau Nu";
    }
  });
  function culoareRandom() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgba(${r}, ${g}, ${b}, 0.4)`;
}

btn.addEventListener("click", () => {
  if (!radioDa.checked && !radioNu.checked) {
    msg.textContent = "Alege Da sau Nu 🙂";
    return;
  }

  container.style.backgroundColor = culoareRandom();
  msg.textContent = "Culoare aleatorie aplicată ";
});

};
