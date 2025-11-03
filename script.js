// -------------------- FORM --------------------

document.getElementById("submitBtn").onclick = function () {
    const form = document.getElementById("myForm");
    const fields = form.elements;
    let valid = true;

    const patterns = {
        pib: /^[А-ЯІЇЄ][а-яіїє']+ \s?[А-ЯІЇЄ]\.[А-ЯІЇЄ]\.$/,
        phone: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
        id: /^[A-ZА-Я]{2} №\d{6}$/,
        faculty: /^[A-ZА-ЯІЇЄҐ\s]{1,8}$/,
        date: /^\d{2}\.\d{2}\.\d{4}$/
    };

    for (let field of fields) {
        if (field.tagName !== "INPUT") continue;
        field.classList.remove("error");

        if (!patterns[field.name].test(field.value)) {
            field.classList.add("error");
            valid = false;
        }
    }

    if (valid) {
        let data = [...fields].filter(f => f.name).map(f => f.value).join("\n");
        alert("Введені дані:\n\n" + data);
    }
};

// -------------------- TABLE --------------------

const table = document.getElementById("myTable");
let num = 1;

for (let r = 0; r < 6; r++) {
    const row = document.createElement("tr");
    for (let c = 0; c < 6; c++) {
        const cell = document.createElement("td");
        cell.textContent = num;

        const cellNum = num;

        cell.onmouseover = () => {
            if (cellNum === 18) {
                cell.style.background = "#" + Math.floor(Math.random()*16777215).toString(16);
            }
        };

        cell.onclick = () => {
            if (cellNum === 18) {
                const color = document.getElementById("colorPicker").value;
                cell.style.background = color;
            }
        };

        cell.ondblclick = () => {
            if (cellNum === 18) {
                const col = c;
                const color = document.getElementById("colorPicker").value;

                for (let x = col; x < 6; x += 2) {
                    for (let y = 0; y < 6; y++) {
                        table.rows[y].cells[x].style.background = color;
                    }
                }
            }
        };

        row.appendChild(cell);
        num++;
    }
    table.appendChild(row);
}
