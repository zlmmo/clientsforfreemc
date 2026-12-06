// Add or edit client entries here. Replace each placeholder URL with a link you control.
const clients = [
  {name:"Anubis Client",type:"Hacked client",version:"Version to verify",description:"Community client listing. Check its official project page for current details.",url:""},
  {name:"Krypton Client",type:"Hacked client",version:"Version to verify",description:"Community client listing. Check its official project page for current details.",url:""},
  {name:"Meteor Client",type:"Utility client",version:"Fabric",description:"Open-source Minecraft utility client with a large module collection.",url:"https://meteorclient.com/"},
  {name:"LiquidBounce",type:"Hacked client",version:"Fabric",description:"Open-source Minecraft client project. Check supported versions before installing.",url:"https://liquidbounce.net/"},
  {name:"Wurst Client",type:"Hacked client",version:"Java",description:"Well-known Minecraft client with a range of gameplay modules.",url:"https://www.wurstclient.net/"},
  {name:"Aristois",type:"Utility client",version:"Java",description:"Minecraft client offering custom features and mod support.",url:"https://aristois.net/"},
  {name:"Impact Client",type:"Hacked client",version:"Legacy / verify",description:"Legacy client project. Check whether it supports your Minecraft version.",url:"https://impactclient.net/"},
  {name:"BleachHack",type:"Utility client",version:"Fabric",description:"Open-source utility client project.",url:"https://github.com/BleachDrainer/BleachHack"},
  {name:"Inertia Client",type:"Hacked client",version:"Legacy / verify",description:"Legacy client listing. Verify project status and compatibility.",url:""},
  {name:"Raven B+",type:"Hacked client",version:"Version to verify",description:"Community client listing. Verify the official project source before downloading.",url:""}
];

const grid = document.querySelector("#client-grid");
const search = document.querySelector("#search");
const resultCount = document.querySelector("#result-count");
const empty = document.querySelector("#empty");
let activeFilter = "all";

function render() {
  const term = search.value.trim().toLowerCase();
  const shown = clients.filter(client => {
    const matchesText = [client.name, client.type, client.description].join(" ").toLowerCase().includes(term);
    const matchesFilter = activeFilter === "all" || client.type === activeFilter;
    return matchesText && matchesFilter;
  });
  resultCount.textContent = `${shown.length} RESULT${shown.length === 1 ? "" : "S"}`;
  document.querySelector("#total-count").textContent = clients.length;
  empty.classList.toggle("hidden", shown.length !== 0);
  grid.innerHTML = shown.map(client => {
    const safeName = client.name.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const action = client.url
      ? `<a class="btn btn-primary" href="${client.url}" target="_blank" rel="noopener noreferrer">Project / download ↗</a>`
      : `<button class="btn btn-primary" type="button" disabled title="Add your URL in script.js">Link coming soon</button>`;
    return `<article class="client-card">
      <div class="card-top"><h3>${safeName}</h3><span class="tag">${client.type}</span></div>
      <p>${client.description}</p>
      <div class="card-meta">${client.version.toUpperCase()}</div>
      <div class="card-actions">${action}<button class="btn btn-secondary" type="button" data-copy="${safeName}">Copy name</button></div>
    </article>`;
  }).join("");
}
search.addEventListener("input", render);
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  render();
}));
grid.addEventListener("click", async event => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    const original = button.textContent;
    button.textContent = "Copied!";
    setTimeout(() => button.textContent = original, 1200);
  } catch {
    button.textContent = "Copy unavailable";
  }
});
render();
