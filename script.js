let books = JSON.parse(localStorage.getItem("books")) || [];

function displayBooks() {
  const tableBody = document.getElementById("bookList");
  tableBody.innerHTML = "";

  books.forEach((book, index) => {
    tableBody.innerHTML += `
            <tr>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.isbn}</td>
                <td><button onclick="deleteBook(${index})">Delete</button></td>
            </tr>
        `;
  });

  localStorage.setItem("books", JSON.stringify(books));
}

function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const isbn = document.getElementById("isbn").value;

  if (title && author && isbn) {
    books.push({ title, author, isbn });
    displayBooks();
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("isbn").value = "";
  } else {
    alert("Please fill all fields!");
  }
}

function deleteBook(index) {
  books.splice(index, 1);
  displayBooks();
}

function searchBook() {
  const searchValue = document.getElementById("search").value.toLowerCase();
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchValue) ||
      book.author.toLowerCase().includes(searchValue)
  );

  const tableBody = document.getElementById("bookList");
  tableBody.innerHTML = "";
  filteredBooks.forEach((book, index) => {
    tableBody.innerHTML += `
            <tr>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.isbn}</td>
                <td><button onclick="deleteBook(${index})">Delete</button></td>
            </tr>
        `;
  });
}

// Display existing books on page load
displayBooks();
