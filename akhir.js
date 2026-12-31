document.getElementById("year").textContent = new Date().getFullYear();

const cookieSelect = document.getElementById("cookieName");
const customerInput = document.getElementById("customerName");
const qtyInput = document.getElementById("cookieQty");
const orderForm = document.getElementById("orderForm");
const orderSummary = document.getElementById("orderSummary");
const selectButtons = document.querySelectorAll(".select-cookie-btn");

selectButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedCookie = btn.dataset.cookie;
    cookieSelect.value = selectedCookie;
    document.getElementById("pesan").scrollIntoView({ behavior: "smooth" });
    customerInput.focus();
  });
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const namaPemesan = customerInput.value.trim();
  const namaCookies = cookieSelect.value;
  const jumlahCookies = Number(qtyInput.value);

  if (!namaPemesan || !namaCookies || jumlahCookies < 1) {
    return;
  }

  orderSummary.classList.remove("hidden");
  orderSummary.innerHTML = `
    <h3> Pesanan Tercatat!</h3>
    <p><strong>Nama Pemesan:</strong> ${escapeHTML(namaPemesan)}</p>
    <p><strong>Nama Cookies:</strong> ${escapeHTML(namaCookies)}</p>
    <p><strong>Jumlah Cookies:</strong> ${jumlahCookies}</p>
  `;

  orderSummary.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

function escapeHTML(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}