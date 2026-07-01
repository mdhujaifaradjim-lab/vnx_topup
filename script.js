const products = {
  diamond: [
    ["25 Diamond", "৳25"],
    ["50 Diamond", "৳45"],
    ["115 Diamond", "৳85"],
    ["240 Diamond", "৳170"],
    ["355 Diamond", "৳255"],
    ["480 Diamond", "৳340"],
    ["610 Diamond", "৳425"],
    ["850 Diamond", "৳595"],
    ["1090 Diamond", "৳760"]
  ],
  weekly: [
    ["Weekly Membership", "৳170"]
  ],
  monthly: [
    ["Monthly Membership", "৳780"]
  ],
  levelup: [
    ["Level 6 +120 Diamond", "৳---"],
    ["Level 15 +200 Diamond", "৳---"],
    ["Level 25 +200 Diamond", "৳---"],
    ["Level 30 +200 Diamond", "৳---"],
    ["Full Package +1270 Diamond", "৳---"]
  ]
};

let current = "diamond";
let selectedName = "";
let selectedPrice = "";

function showCategory(type) {
  current = type;

  document.querySelectorAll(".cat").forEach(btn => {
    btn.classList.remove("active");
  });

  loadProducts();
}

function loadProducts() {
  const list = document.querySelector(".product-list");

  if (!list) return;

  list.innerHTML = "";

  products[current].forEach(item => {
    list.innerHTML += `
      <div class="card" onclick="selectPackage('${item[0]}','${item[1]}')">
        <div class="name">${item[0]}</div>
        <div class="price">${item[1]}</div>
      </div>
    `;
  });
}

function selectPackage(name, price) {
  const uid = document.getElementById("uid");

  if (!uid.value) {
    alert("আগে UID লিখুন");
    return;
  }

  selectedName = name;
  selectedPrice = price;

  document.getElementById("nextBtn").style.display = "inline-block";
}

window.onload = function () {

  loadProducts();

  const nextBtn = document.getElementById("nextBtn");

  if (!nextBtn) return;

  nextBtn.onclick = function () {

    const uid = document.getElementById("uid").value;

    const msg = `আমি টপ-আপ করতে চাই

UID: ${uid}

Package: ${selectedName}

Price: ${selectedPrice}`;

    if (confirm("OK = WhatsApp\nCancel = Facebook")) {

      window.open(
        "https://wa.me/8801635751294?text=" +
        encodeURIComponent(msg),
        "_blank"
      );

    } else {

      window.open(
        "https://www.facebook.com/share/1EBA4fhGtU/",
        "_blank"
      );

    }
  };
};