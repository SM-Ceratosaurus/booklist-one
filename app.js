
const bookForm = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");
const emptyMessage = document.getElementById("emptyMessage");


let books = JSON.parse(localStorage.getItem("books")) || [];

// Generate unique ID
function generateID() {
	return books.length > 0
	? Math.max(...books.map(book => book.id)) + 1
	: 1;
}

// Save books to localStorage
function saveBooks() {
	localStorage.setItem("books", JSON.stringify(books));
}

// Render books to table
function renderBooks() {
	bookList.innerHTML = "";

	if (books.length === 0) {
		emptyMessage.style.display = "block";
	} else {
		emptyMessage.style.display = "none";
	}

	books.forEach(book => {
		const row = document.createElement("tr");

		let statusClass = "";

		if (book.status === "Reading") {
			statusClass = "reading";
		} else if (book.status === "Completed") {
			statusClass = "completed";
		} else {
			statusClass = "planned";

		}

        row.innerHTML = `
			<td>${book.id}</td>
			<td>${book.title}</td>
			<td>${book.author}</td>
			<td>${book.dateAdded}</td>
			<td>
				<span class="status ${statusClass}">
				${book.status}
            </span>
			</td>
			<td>${book.notes}</td>
			<td>
			<button class="delete-btn" onclick="deleteBook(${book.id})">
              Delete
            </button>
          </td>
        `;

        bookList.appendChild(row);
		});
    }

	// spacer

    // Add book
    bookForm.addEventListener("submit", function(e) {
		e.preventDefault();

    const newBook = {
		id: generateID(),
		title: document.getElementById("title").value,
		author: document.getElementById("author").value,
		dateAdded: document.getElementById("dateAdded").value,
		status: document.getElementById("status").value,
		notes: document.getElementById("notes").value
    };

    books.push(newBook);

    saveBooks();
    renderBooks();

    bookForm.reset();
    });

    // DELETE BOOK
    function deleteBook(id) {
		books = books.filter(book => book.id !== id);
		saveBooks();
		renderBooks();
    }

    // ship it
    renderBooks();