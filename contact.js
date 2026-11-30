document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');

    function afiseazaRecenzii() {
        const sectiuneVeche = document.getElementById('recenzii');
        if (sectiuneVeche) {
            sectiuneVeche.remove();
        }

        const recenzii = JSON.parse(localStorage.getItem('recenzii')) || [];
        if (recenzii.length === 0) return;

        const sectiuneRecenzii = document.createElement('section');
        sectiuneRecenzii.id = 'recenzii';
        sectiuneRecenzii.innerHTML = '<h2>Recenzii</h2>';

        const container = document.createElement('div');
        container.id = 'container-recenzii';

        recenzii.forEach((recenzie, index) => {
            const divRecenzie = document.createElement('div');
            divRecenzie.className = 'recenzie';
            divRecenzie.innerHTML =`<strong>${recenzie.nume}</strong> (${recenzie.data || "fara data"}): ${recenzie.mesaj}`;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Sterge';
            deleteBtn.className = 'delete-btn';
            deleteBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                recenzii.splice(index, 1);
                localStorage.setItem('recenzii', JSON.stringify(recenzii));
                afiseazaRecenzii();
            });
            divRecenzie.addEventListener("click", function (e) {
                e.currentTarget.classList.toggle("selectata");
                console.log("target:", e.target);
                console.log("currentTarget:", e.currentTarget);
                const stil = getComputedStyle(e.currentTarget);
            });
            divRecenzie.appendChild(deleteBtn);
            container.appendChild(divRecenzie);
        });

        sectiuneRecenzii.appendChild(container);
        const main = document.querySelector('main');
        const footer = document.querySelector('footer');
        document.body.insertBefore(sectiuneRecenzii, footer);
    }

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nume = document.getElementById('nume').value.trim();
  const mesaj = document.getElementById('mesaj').value.trim();

  const numeRegex = /^[A-Za-zĂÂÎȘȚăâîșț ]{2,30}$/; 
  const mesajRegex = /^.{10,300}$/;                 

  if (!numeRegex.test(nume)) {
    alert('Numele trebuie să aibă 2-30 caractere și să conțină doar litere și spații.');
    return;
  }

  if (!mesajRegex.test(mesaj)) {
    alert('Recenzia trebuie să aibă între 10 și 300 de caractere.');
    return;
  }
  const data = new Date().toLocaleDateString("ro-RO");
  const recenzie = { nume, mesaj, data };
  
  let recenzii = JSON.parse(localStorage.getItem('recenzii')) || [];
  recenzii.push(recenzie);
  localStorage.setItem('recenzii', JSON.stringify(recenzii));

  form.reset();
  afiseazaRecenzii();
  alert('Recenzia ta a fost trimisă cu succes!');
});

    afiseazaRecenzii();
});
