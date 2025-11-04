document.addEventListener("DOMContentLoaded", () => {
  const counterValue = document.getElementById("counter-value");
  const resetBtn = document.getElementById("reset-btn");
  let counter = 0;
  // Recupera il valore da sessionStorage, se presente
  const stored = sessionStorage.getItem("counter");
  if (stored !== null) {
    counter = parseInt(stored, 10) || 0;
  }
  if (counterValue) {
    counterValue.textContent = counter;
    const interval = setInterval(() => {
      counter++;
      counterValue.textContent = counter;
      sessionStorage.setItem("counter", counter);
    }, 1000);

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        counter = 0;
        counterValue.textContent = counter;
        sessionStorage.setItem("counter", counter);
      });
    }
  }
});
