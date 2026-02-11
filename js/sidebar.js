document.querySelectorAll(".menu-toggle").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelectorAll(".menu-content").forEach(c => {
      if (c !== button.nextElementSibling) {
        c.style.maxHeight = null;
        c.previousElementSibling.querySelector(".arrow").classList.remove("rotate-90");
      }
    });

    const content = button.nextElementSibling;
    const arrow = button.querySelector(".arrow");

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      arrow.classList.remove("rotate-90");
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      arrow.classList.add("rotate-90");
    }

  });
});
