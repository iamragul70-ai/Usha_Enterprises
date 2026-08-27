const pricingData = [
  {
    id: "lotus",
    name: "Lotus 10 kg",
    label: "Signature pack",
    description: "Premium 10 kg bulk food pack for restaurants, caterers, and wholesale buyers.",
    packs: [{ sizeKg: 10, price: 520, sourceLabel: "Usha Enterprises wholesale rate" }]
  },
  {
    id: "master",
    name: "Master 10 kg",
    label: "Classic bulk",
    description: "Reliable 10 kg pack for retailers, distributors, and food service teams.",
    packs: [{ sizeKg: 10, price: 450, sourceLabel: "Usha Enterprises standard pack" }]
  },
  {
    id: "grandmaster",
    name: "GrandMaster 10 kg",
    label: "Premium choice",
    description: "Top-tier 10 kg pack for premium bulk orders and premium kitchens.",
    packs: [{ sizeKg: 10, price: 500, sourceLabel: "Usha Enterprises premium pack" }]
  },
  {
    id: "fiveStar",
    name: "5 star 10 kg",
    label: "Value blend",
    description: "High-quality 10 kg bulk pack designed for premium taste and superior value.",
    packs: [{ sizeKg: 10, price: 580, sourceLabel: "Usha Enterprises wholesale guidance" }]
  },
  {
    id: "viruksham",
    name: "viruksham 10 kg",
    label: "Trusted pack",
    description: "Trusted 10 kg bulk pack with excellent freshness and aroma for regular buyers.",
    packs: [{ sizeKg: 10, price: 540, sourceLabel: "Usha Enterprises trusted rate" }]
  }
];

const checkedDate = "July 28, 2026";

const productGrid = document.getElementById("productGrid");
const priceTableBody = document.getElementById("priceTableBody");
const priceNote = document.getElementById("priceNote");
const insightList = document.getElementById("insightList");
const productSelect = document.getElementById("productSelect");
const packSelect = document.getElementById("packSelect");
const bagCount = document.getElementById("bagCount");
const marginPercent = document.getElementById("marginPercent");
const clientName = document.getElementById("clientName");
const baseAmount = document.getElementById("baseAmount");
const sellAmount = document.getElementById("sellAmount");
const totalWeight = document.getElementById("totalWeight");
const quoteSummary = document.getElementById("quoteSummary");
const copySummary = document.getElementById("copySummary");

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

function renderCatalog() {
  productGrid.innerHTML = pricingData
    .map((product) => {
      const packTags = product.packs
        .map((pack) => `<span>${pack.sizeKg} kg - ${formatCurrency(pack.price)}</span>`)
        .join("");

      return `
        <article class="surface product-card">
          <header>
            <div>
              <p class="eyebrow">${product.name}</p>
              <h3>${product.name}</h3>
            </div>
            <span class="product-badge">${product.label}</span>
          </header>
          <p>${product.description}</p>
          <div class="pack-tags">${packTags}</div>
        </article>
      `;
    })
    .join("");
}

function renderPricingTable() {
  priceTableBody.innerHTML = pricingData
    .flatMap((product) =>
      product.packs.map((pack) => `
        <tr>
          <td>${product.name}</td>
          <td>${pack.sizeKg} kg</td>
          <td>${formatCurrency(pack.price)}</td>
          <td>${pack.sourceLabel}</td>
        </tr>
      `)
    )
    .join("");

  priceNote.textContent = `These wholesale guide prices were prepared by Usha Enterprises on ${checkedDate}. Confirm final rates with the buyer before issuing a formal quote.`;
}

function renderInsights() {
  const items = [
    { title: "Lotus 10 kg is built for regular wholesale demand", text: "A dependable product for retailers and caterers who need stable inventory and fast reorder cycles." },
    { title: "Master 10 kg balances quality and cost", text: "A strong option for budget-aware kitchens and distributors seeking good value in every bag." },
    { title: "GrandMaster 10 kg targets premium bulk buyers", text: "Ideal for restaurants and businesses that want a higher-grade product with consistent packaging." }
  ];

  insightList.innerHTML = items
    .map(
      (item) => `
        <article class="insight">
          <strong>${item.title}</strong>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function populateSelectors() {
  productSelect.innerHTML = pricingData.map((product) => `<option value="${product.id}">${product.name}</option>`).join("");
  syncPackOptions();
}

function syncPackOptions() {
  const selectedProduct = pricingData.find((product) => product.id === productSelect.value) ?? pricingData[0];
  packSelect.innerHTML = selectedProduct.packs.map((pack) => `<option value="${pack.sizeKg}">${pack.sizeKg} kg - ${formatCurrency(pack.price)}</option>`).join("");
}

function updateQuote() {
  const product = pricingData.find((entry) => entry.id === productSelect.value) ?? pricingData[0];
  const pack = product.packs.find((entry) => entry.sizeKg === Number(packSelect.value)) ?? product.packs[0];
  const bags = Math.max(Number(bagCount.value) || 0, 0);
  const margin = Math.max(Number(marginPercent.value) || 0, 0);
  const customer = clientName.value.trim() || "your client";

  const base = pack.price * bags;
  const selling = Math.round(base * (1 + margin / 100));
  const weight = pack.sizeKg * bags;
  const perBagSell = bags > 0 ? Math.round(selling / bags) : 0;

  baseAmount.textContent = formatCurrency(base);
  sellAmount.textContent = formatCurrency(selling);
  totalWeight.textContent = `${weight.toLocaleString("en-IN")} kg`;

  quoteSummary.textContent = `Draft quote for ${customer}: ${bags} bags of ${product.name} in ${pack.sizeKg} kg packs. Base value is ${formatCurrency(base)}, suggested selling at ${margin}% margin is ${formatCurrency(selling)}, which is about ${formatCurrency(perBagSell)} per bag for a total dispatch weight of ${weight.toLocaleString("en-IN")} kg.`;
}

async function copyQuoteSummary() {
  const text = quoteSummary.textContent.trim();
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    copySummary.textContent = "Copied";
  } catch (error) {
    copySummary.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    copySummary.textContent = "Copy summary";
  }, 1500);
}

renderCatalog();
renderPricingTable();
renderInsights();
populateSelectors();
updateQuote();

productSelect.addEventListener("change", () => {
  syncPackOptions();
  updateQuote();
});
packSelect.addEventListener("change", updateQuote);
bagCount.addEventListener("input", updateQuote);
marginPercent.addEventListener("input", updateQuote);
clientName.addEventListener("input", updateQuote);
copySummary.addEventListener("click", copyQuoteSummary);
