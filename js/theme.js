const THEMES = [
    { id: "paper", label: "papel" },
    { id: "light", label: "claro" },
    { id: "dark", label: "escuro" },
    { id: "soft", label: "suave" },
    { id: "terminal", label: "terminal" },
];

const toggleBtn = document.getElementById("theme-toggle");
const themeName = document.getElementById("theme-name");

function applyTheme(id) {
    const theme = THEMES.find((t) => t.id === id) || THEMES[0];
    document.documentElement.setAttribute("data-theme", theme.id);
    themeName.textContent = theme.label;
    localStorage.setItem("theme", theme.id);
}

const currentId =
    document.documentElement.getAttribute("data-theme") || "paper";
applyTheme(currentId);

toggleBtn.addEventListener("click", () => {
    const active = document.documentElement.getAttribute("data-theme");
    const idx = THEMES.findIndex((t) => t.id === active);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id);
});
