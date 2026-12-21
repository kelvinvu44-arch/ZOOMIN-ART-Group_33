const sortSelect = document.getElementById("sort-select");

sortSelect?.addEventListener("change", (e) => {
  // TODO: Gespeicherte Bilder aus localStorage nach Auswahl (e.target.value) sortieren
  console.log("Sortiere Galerie nach:", e.target.value);
});
