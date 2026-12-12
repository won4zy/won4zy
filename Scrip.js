
const search = document.getElementById("search");

const items = document.querySelectorAll(
  ".grid article, .code-card"
);

search.addEventListener("input", function () {
  const query = search.value.toLowerCase().trim();

  items.forEach(function (item) {
    const content = item.textContent.toLowerCase();

    item.style.display = content.includes(query)
      ? ""
      : "none";
  });
});

console.log("WON4ZY Developer Center loaded!");
