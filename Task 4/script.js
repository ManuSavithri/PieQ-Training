function addItem() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.textContent = text;
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") addItem();
});