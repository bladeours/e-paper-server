const todos = JSON.parse(document.currentScript.dataset.todos);

(async function () {
    let html = "";

    try {
        const cw = await window.weatherData;
        if (cw) {
            const icon = getWeatherIcon(cw.weathercode, false);
            html += `<span class="todo-current-temp">
                        <span class="hour">${new Date().toLocaleTimeString("pl").substring(0,5)}</span>
                        <span class="temp">${cw.temperature}°C</span>
                        <span class="icon">${icon}</span>
                    </span>`;
        }
    } catch (e) { /* weather failed, skip header */ }

    html += "<ul>";
    for (const todo of todos) {
        const done = todo[3].toLowerCase() === "x";
        html += `
            <li class="${done ? "todo-done" : ""}">
                <span class="todo-checkbox">${done ? "✓" : ""}</span>
                <span class="todo-text">${todo.substring(6)}</span>
            </li>`;
    }
    html += "</ul>";

    document.getElementById("todos").innerHTML = html;

    const container = document.getElementById("todos");
    const items = container.querySelectorAll("li");

    items.forEach(item => {
        item.style.display = "";
    });

    items.forEach(item => {
        const containerBottom = container.getBoundingClientRect().bottom;
        const itemBottom = item.getBoundingClientRect().bottom;

        if (itemBottom > containerBottom) {
            item.style.display = "none";
        }
    });
})();