// hae HTML-elementit jQeurya käyttäen
const inputBox = $("#inputBox");
const listContainer = $("#listContainer");

// Lataa tallenetut tehtävät sivulle
listContainer.html(localStorage.getItem("tasks"));

// Tehtävät merkitään tehdyksi
listContainer.on("click", "li", function () {
    $(this).toggleClass("checked");

// Tallennetaan lista
    localStorage.setItem("tasks", listContainer.html());
});

//Poistetaan tehtävä
listContainer.on("click", ".deleteButton", function (event) {
    event.stopPropagation();
    $(this).parent().remove();

// Tallennetaan lista poiston jälkeen
    localStorage.setItem("tasks", listContainer.html());
});

// Tehtävien lisäääminen
window.addTask = function () {

    if (inputBox.val() === "") {
        alert("Pakko kirjoittaa jotain! :)");

    } else {
        // uusi tehtävä luodaan
        const newToDo = $("<li></li>");
        // tehtävän teksti lisätään
        newToDo.text(inputBox.val());

        // poistonappi luodaan
        const deleteButton = $("<button></button>");

        deleteButton.text("Poista");
        deleteButton.addClass("deleteButton");

        //Lisätään poistonappi tehtävään
        newToDo.append(deleteButton);

        // Tehtävä lisätään listaan
        listContainer.append(newToDo);

        //tallentaa listan
        localStorage.setItem("tasks", listContainer.html());

        //Tyhjentää syöttökentän
        inputBox.val("");
    }
    };
