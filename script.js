// Hae HTML-elementit jQeurya käyttäen
const inputBox = $("#inputBox");
const listContainer = $("#listContainer");

// Lataa tallenetut tehtävät sivulle
listContainer.html(localStorage.getItem("tasks"));

// Tehtävät voi merkitä tehdyksi
listContainer.on("click", "li", function () {
    $(this).toggleClass("checked");

// Tallentaa listaan tehdyn merkinnän
    localStorage.setItem("tasks", listContainer.html());
});

// Poistetaan tehtävä
listContainer.on("click", ".deleteButton", function () {
    $(this).parent().remove();

// Tallennetaan listan poiston jälkeen
    localStorage.setItem("tasks", listContainer.html());
});


// Tehtävien lisäääminen
function addTask() {

    // Alert, jos jättää kentän tyhjäksi
    if (inputBox.val() === "") {
        alert("Pakko kirjoittaa jotain! :)");

    } else {
        // Uusi tehtävä luodaan ja teksti lisätään
        const newToDo = $("<li></li>");
        newToDo.text(inputBox.val());

        // Poistonappi luodaan
        const deleteButton = $("<button></button>");
        deleteButton.text("Poista");
        deleteButton.addClass("deleteButton");

        // Lisätään poistonappi 
        newToDo.append(deleteButton);

        // Lisätään tehtävä 
        listContainer.append(newToDo);

        // Tallentaa listan
        localStorage.setItem("tasks", listContainer.html());

        // Tyhjentää syöttökentän
        inputBox.val("");
    }
    };
