window.onload = function ()  {
  const user = localStorage.getItem("loggedUser");

  if (!user) {
    alert("Trebuie să fii logat pentru a accesa această pagină!");
    window.location.href = "pagprincipala.html";
  }
};
