const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

// Function to show notes from localStorage
function showNotes() {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    notesContainer.innerHTML = ''; // Clear the container before adding notes

    savedNotes.forEach(note => {
        const noteContainer = document.createElement("div");
        noteContainer.classList.add("note-container");

        let inputBox = document.createElement("p");
        inputBox.classList.add("input-box");
        inputBox.setAttribute("contenteditable", "true");
        inputBox.innerHTML = note.content; // Set the note content

        let img = document.createElement("img");
        img.src = "deletebutton.png"; // Path to your delete image
        img.classList.add("delete-btn"); // For styling the delete button

        noteContainer.appendChild(inputBox);
        noteContainer.appendChild(img);

        notesContainer.appendChild(noteContainer);

        // Add the delete event listener for each note
        img.addEventListener("click", () => deleteNote(noteContainer, note));

        // Update localStorage on keyup
        inputBox.addEventListener("keyup", updateStorage);
    });
}

// Function to update the notes in localStorage
function updateStorage() {
    const notes = [];
    document.querySelectorAll('.notes-container .note-container').forEach(noteContainer => {
        const inputBox = noteContainer.querySelector('p');
        notes.push({ content: inputBox.innerHTML });
    });

    localStorage.setItem("notes", JSON.stringify(notes));
}

// Event listener for the 'Create Note' button
createBtn.addEventListener("click", () => {
    const noteContainer = document.createElement("div");
    noteContainer.classList.add("note-container");

    let inputBox = document.createElement("p");
    inputBox.classList.add("input-box");
    inputBox.setAttribute("contenteditable", "true");

    let img = document.createElement("img");
    img.src = "deletebutton.png"; // Path to your delete image
    img.classList.add("delete-btn");

    noteContainer.appendChild(inputBox);
    noteContainer.appendChild(img);

    notesContainer.appendChild(noteContainer);

    // Add the delete event listener for the new note
    img.addEventListener("click", () => deleteNote(noteContainer, { content: "" }));

    // Update the localStorage after adding the new note
    updateStorage();

    // Rebind the keyup event to the new input box
    inputBox.addEventListener("keyup", updateStorage);
});

// Function to delete a note
function deleteNote(noteContainer, note) {
    noteContainer.remove();
    updateStorage(); // Update localStorage after deleting a note
}

// Show notes initially
showNotes();
