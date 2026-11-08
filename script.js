hljs.highlightAll();

const getCookie = function (name) {
    return Cookies.get(name);
}

const setCookie = function (name, value) {
    Cookies.set(name, value, {
        expires: 365,
        path: "/",
        sameSite: "none",
        secure: true
    });
}

const delCookie = function (name) {
    Cookies.remove(name, {
        path: "/",
        sameSite: "none",
        secure: true
    });
}

const themeReload = function () {
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("theme").value = theme;
    setCookie("theme", theme);
}

let theme = getCookie("theme");
if (!["light", "nil", "dark", "sepia", "milligram", "pure", "sakura", "skeleton", "bootstrap", "medium", "tufte"].includes(theme)) {
    theme = "light";
}
themeReload();

document.getElementById("theme").addEventListener("change", function (e) {
    theme = e.target.value;
    themeReload();
});
