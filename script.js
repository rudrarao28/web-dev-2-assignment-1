let events = JSON.parse(localStorage.getItem("events")) || [];

function save() {
    localStorage.setItem("events", JSON.stringify(events));
}

function addEvent() {
    const title = document.getElementById("title").value.trim();
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const desc = document.getElementById("desc").value.trim();

    if (!title || !date) {
        alert("Title and date are required");
        return;
    }

    const event = { id: Date.now(), title, date, category, desc };
    events.push(event);
    save();
    render();

    document.getElementById("title").value = "";
    document.getElementById("date").value = "";
    document.getElementById("desc").value = "";
}

function deleteEvent(id) {
    events = events.filter(e => e.id !== id);
    save();
    render();
}

function clearEvents() {
    if (confirm("Delete all events?")) {
        events = [];
        save();
        render();
    }
}

function render() {
    const container = document.getElementById("events");
    container.innerHTML = "";

    if (events.length === 0) {
        container.innerHTML = "<p class='small'>No events added yet.</p>";
        return;
    }

    events.forEach(e => {
        const div = document.createElement("div");
        div.className = "event-card";
        div.innerHTML = `
            <button class="delete-btn" onclick="deleteEvent(${e.id})">X</button>
            <h3>${e.title}</h3>
            <div class="small">${e.date} | ${e.category}</div>
            <p>${e.desc || ""}</p>
        `;
        container.appendChild(div);
    });
}

render();