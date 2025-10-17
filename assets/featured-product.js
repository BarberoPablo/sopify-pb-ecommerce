document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("add-to-cart");
  const optionSelects = document.querySelectorAll("select");

  let currentVariantId = window.productVariants[0].id;

  function findVariantId(selectedOptions) {
    // `window.productVariants is exported in featured-product.liquid` and it should be an array of variant objects with id and option values
    return window.productVariants.find((variant) => variant.options.every((opt, index) => opt === selectedOptions[index]))?.id;
  }

  optionSelects.forEach((select) => {
    select.addEventListener("change", () => {
      const selectedOptions = Array.from(optionSelects).map((s) => s.value);
      currentVariantId = findVariantId(selectedOptions);
    });
  });

  button.addEventListener("click", (e) => {
    e.preventDefault();

    if (!currentVariantId) {
      alert("No variant available!");
      return;
    }

    fetch("/cart/add.js", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: currentVariantId, quantity: 1 }),
    })
      .then((res) => res.json())
      .then((data) => alert(`${data.title} added to cart!`))
      .catch((err) => console.error(err));
  });
});
