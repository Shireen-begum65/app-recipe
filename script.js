function registerUser() {
  const user = document.getElementById("username")?.value;
  const pass = document.getElementById("password")?.value;
  if (user && pass) {
    localStorage.setItem("user", user);
    window.location.href = "rcategory.html";
  } else {
    alert("Please enter name/email and password");
  }
}
function goToItems() {
  const category = document.getElementById("category")?.value;
  if (category) {
    localStorage.setItem("selectedCategory", category);
    window.location.href = "items.html";
  } else {
    alert("Please select a category");
  }
}
if (window.location.pathname.includes("items.html")) {
  window.addEventListener("DOMContentLoaded", () => {
    const itemList = {
      snacks: ["Samosa", "Pakora", "Fries"],
      vegan: ["Salad", "Tofu Stir Fry", "Vegan Burger"],
      nonveg: ["Chicken Curry", "Fish Fry", "Mutton Biryani"],
      desserts: ["Cake", "Brownie", "Gulab Jamun"],
      icecreams: ["Vanilla", "Chocolate", "Mango"],
    };
    const category = localStorage.getItem("selectedCate//gory");
    const container = document.getElementById("itemsContainer");
    container.innerHTML = "";
    if (!category || !itemList[category]) {
      container.innerHTML = "<p>No items available.</p>";
      return;
    }
    itemList[category].forEach((item) => {
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = item;
      checkbox.value = item;
      const label = document.createElement("label");
      label.htmlFor = item;
      label.innerText = item;
      container.appendChild(checkbox);
      container.appendChild(label);
      container.appendChild(document.createElement("br"));
	  });
  });
}
function confirmSelection() {
  const selected = [];
  document
    .querySelectorAll("#itemsContainer input[type='checkbox']:checked")
    .forEach((cb) => {
      selected.push(cb.value);
    });
  if (selected.length === 0) {
    alert("Please select at least one item");
    return;
  }
  localStorage.setItem("selectedItems", JSON.stringify(selected));
  window.location.href = "summ.html";
}
function resetApp() {
  localStorage.clear();
  window.location.href = "index1.html";
}
