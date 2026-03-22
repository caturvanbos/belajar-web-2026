function tambah() {
    let input = document.getElementById("inputTeks").value;

    if (input === "") {
        return
    }

    let li = document.createElement("li");
    li.textContent = input;

    document.getElementById("list").appendChild(li)

    document.getElementById("inputTeks").value = "";
}
