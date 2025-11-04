// Script per Esercizio 1 - Gestione localStorage

document.addEventListener("DOMContentLoaded", () => {
  const saveBtn = document.getElementById("save-btn");
  const removeBtn = document.getElementById("remove-btn");
  const usernameInput = document.getElementById("username");
  const savedNamesList = document.getElementById("saved-names-list");

  // Funzione per mostrare tutti i nomi salvati
  function renderSavedNames() {
    const names = JSON.parse(localStorage.getItem("usernames") || "[]");
    savedNamesList.innerHTML = "";
    if (names.length === 0) {
      savedNamesList.innerHTML =
        '<li class="list-group-item text-muted">Nessun nome salvato</li>';
    } else {
      names.forEach((name) => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = name;
        savedNamesList.appendChild(li);
      });
    }
    usernameInput.value = "";
  }

  // Mostra tutti i nomi salvati all'avvio
  renderSavedNames();

  // Salva nome in localStorage
  saveBtn.addEventListener("click", () => {
    const name = usernameInput.value.trim();
    if (name) {
      let names = JSON.parse(localStorage.getItem("usernames") || "[]");
      if (!names.includes(name)) {
        names.push(name);
        localStorage.setItem("usernames", JSON.stringify(names));
        renderSavedNames();
      } else {
        alert("Questo nome è già stato salvato.");
      }
    }
  });

  // Rimuovi nome da localStorage
  removeBtn.addEventListener("click", () => {
    const name = usernameInput.value.trim();
    let names = JSON.parse(localStorage.getItem("usernames") || "[]");
    if (name && names.includes(name)) {
      names = names.filter((n) => n !== name);
      localStorage.setItem("usernames", JSON.stringify(names));
      renderSavedNames();
    } else {
      alert("Nome non trovato nella lista.");
    }
  });
});
