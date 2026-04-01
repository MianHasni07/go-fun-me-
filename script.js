const items = document.querySelectorAll(".faq-item");

items.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    
    if (item.classList.contains("active")) {
      item.classList.remove("active");
    } else {
      // close others
      items.forEach(i => i.classList.remove("active"));

      // open clicked
      item.classList.add("active");
    }

  });
});