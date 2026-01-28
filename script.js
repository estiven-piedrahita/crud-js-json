const form = document.getElementById("ideaForm");
const cards = document.getElementById("cardsContainer");
const title = document.getElementById("title");
const categorySelect = document.getElementById("category");
const description = document.getElementById("description");

let ideas = [];

async function createIdeas() {
    let info = {
        title: title.value,
        category: categorySelect.value,
        description: description.value,
    };

    let init = await fetch("http://localhost:3000/ideas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(info)
    });
    let ideaCreate = await init.json();
    console.log("idea creada", ideaCreate);
    getIdeas();
}

async function getIdeas() {
    let init = await fetch("http://localhost:3000/ideas");
    ideas = await init.json();
    showcard(); 
}

async function deleteIdeas(id) {
    await fetch(`http://localhost:3000/ideas/${id}`, {
        method: "DELETE",
    });
    getIdeas();
}

async function editIdeas(id) {
    let data = await fetch(`http://localhost:3000/ideas/${id}`);
    let idea = await data.json();

    title.value = idea.title;
    categorySelect.value = idea.category;
    description.value = idea.description;

    editId = id;
}

async function uptadeIdeas(id) {
    let info = {
        title: title.value,
        category: categorySelect.value,
        description: description.value,
    };

    await fetch(`http://localhost:3000/ideas/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(info)
    });
    getIdeas();
}

let editId = null;

form.addEventListener("submit", saveInfo);
document.addEventListener("DOMContentLoaded", getIdeas);

function saveInfo(e) {
    e.preventDefault();

    if (editId != null) {
        uptadeIdeas(editId);
        editId = null;
    } else {
        createIdeas();
    }
    form.reset();
}

function showcard() {
    cards.innerHTML = "";
    ideas.forEach(idea => {
        let div = document.createElement("div");
        div.classList.add("card")
        div.innerHTML = `
            <h3>${idea.title}</h3>
            <p>${idea.description}</p>
            <div class="actions">
                <button class="btn edit" data-id="${idea.id}">Editar</button>
                <button class="btn delete" data-id="${idea.id}">Eliminar</button>
            </div>
        `;
        cards.append(div);
    });
}

document.addEventListener("click", (e) => {
    const btnDelete = e.target.closest(".delete");
    if (btnDelete) {
        let id = btnDelete.dataset.id;
        deleteIdeas(id);
    }
});

document.addEventListener("click", (e) => {
    let btnEdit = e.target.closest(".edit");
    if (btnEdit) {
        let id = btnEdit.dataset.id;
        console.log(id);
        editIdeas(id);
    }
});
