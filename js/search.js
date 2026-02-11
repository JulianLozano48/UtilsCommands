const input = document.getElementById("searchInput");
const items = document.querySelectorAll(".item");

input.addEventListener("keyup", () => {
  const filtro = input.value.toLowerCase();

  items.forEach(item => {
    const texto = item.textContent.toLowerCase();

    if (texto.includes(filtro)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});