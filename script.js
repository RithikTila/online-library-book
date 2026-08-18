let books = JSON.parse(localStorage.getItem("booknestBooks")) || [

    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        icon: "📕",
        favorite: false
    },

    {
        id: 2,
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Technology",
        icon: "📘",
        favorite: false
    },

    {
        id: 3,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        icon: "📗",
        favorite: false
    },

    {
        id: 4,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self Help",
        icon: "📙",
        favorite: false
    },

    {
        id: 5,
        title: "The Psychology of Money",
        author: "Morgan Housel",
        category: "Business",
        icon: "📘",
        favorite: false
    },

    {
        id: 6,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Fantasy",
        icon: "📕",
        favorite: false
    }

];
const bookContainer =
    document.getElementById("bookContainer");
const searchInput =
    document.getElementById("searchInput");
const categoryFilter =
    document.getElementById("categoryFilter");
const favoriteFilter =
    document.getElementById("favoriteFilter");
const bookForm =
    document.getElementById("bookForm");
const totalBooks =
    document.getElementById("totalBooks");
const favoriteBooks =
    document.getElementById("favoriteBooks");
const availableBooks =
    document.getElementById("availableBooks");
const noBooks =
    document.getElementById("noBooks");
function saveBooks() {
    localStorage.setItem(
        "booknestBooks",
        JSON.stringify(books)
    );
}
function displayBooks() {
    const searchValue =
        searchInput.value.toLowerCase().trim();
    const category =
        categoryFilter.value;
    const favoritesOnly =
        favoriteFilter.classList.contains("active");
    const filteredBooks = books.filter(book => {
        const matchesSearch =
            book.title.toLowerCase().includes(searchValue) ||
            book.author.toLowerCase().includes(searchValue);
        const matchesCategory =
            category === "all" ||
            book.category === category;
        const matchesFavorite =
            !favoritesOnly ||
            book.favorite;
        return (
            matchesSearch &&
            matchesCategory &&
            matchesFavorite
        );
    });
    bookContainer.innerHTML = "";
    if (filteredBooks.length === 0) {
        noBooks.style.display = "block";
    } else {
        noBooks.style.display = "none";
        filteredBooks.forEach(book => {
            const card =
                document.createElement("div");
            card.className = "book-card";
            card.innerHTML = `
                <div class="book-cover">
                    ${book.icon}
                </div>
                <div class="book-info">
                    <h3>${book.title}</h3>
                    <p class="author">
                        ${book.author}
                    </p>
                    <span class="category">
                        ${book.category}
                    </span>
                    <div class="book-actions">
                        <button
                            class="read-btn"
                            onclick="openBook(${book.id})"
                        >
                            📖 Read
                        </button>
                        <button
                            class="favorite"
                            onclick="toggleFavorite(${book.id})"
                        >
                            ${book.favorite ? "❤️" : "🤍"}
                        </button>
                        <button
                            class="delete-btn"
                            onclick="deleteBook(${book.id})"
                        >
                            🗑️
                        </button>
                    </div>
                </div>
            `;
            bookContainer.appendChild(card);
        });
    }
    updateStats();
}
function updateStats() {
    totalBooks.textContent =
        books.length;
    favoriteBooks.textContent =
        books.filter(book => book.favorite).length;
    availableBooks.textContent =
        books.length;

}
searchInput.addEventListener(
    "input",
    displayBooks
);
categoryFilter.addEventListener(
    "change",
    displayBooks
);
favoriteFilter.addEventListener(
    "click",
    () => {
        favoriteFilter.classList.toggle("active");
        displayBooks();
    }
);
function toggleFavorite(id) {
    const book =
        books.find(book => book.id === id);
    if (!book) return;
    book.favorite =
        !book.favorite;
    saveBooks();
    displayBooks();
    if (book.favorite) {
        showToast(
            "Added to favorites ❤️"
        );
    } else {
        showToast(
            "Removed from favorites"
        );
    }
}
function deleteBook(id) {
    const book =
        books.find(book => book.id === id);
    if (!book) return;
    const confirmDelete =
        confirm(
            `Delete "${book.title}" from your library?`
        );
    if (!confirmDelete) return;
    books =
        books.filter(book => book.id !== id);
    saveBooks();
    displayBooks();
    showToast(
        "Book deleted successfully 🗑️"
    );

}
bookForm.addEventListener(
    "submit",
    function(event) {
        event.preventDefault();
        const title =
            document.getElementById("bookTitle")
                .value.trim();
        const author =
            document.getElementById("bookAuthor")
                .value.trim();
        const category =
            document.getElementById("bookCategory")
                .value;
        const icon =
            document.getElementById("bookIcon")
                .value;
        if (
            title === "" ||
            author === "" ||
            category === ""
        ) {
            showToast(
                "Please fill all fields!"
            );
            return;
        }
        const newBook = {
            id: Date.now(),
            title: title,
            author: author,
            category: category,
            icon: icon,
            favorite: false
        };
        books.push(newBook);
        saveBooks();
        displayBooks();
        bookForm.reset();
        showToast(
            "Book added successfully! 📚"
        );
        document
            .getElementById("library")
            .scrollIntoView({
                behavior: "smooth"
            });
    }
);
const modal =
    document.getElementById("bookModal");
const closeModal =
    document.getElementById("closeModal");
const modalIcon =
    document.getElementById("modalIcon");
const modalTitle =
    document.getElementById("modalTitle");
const modalAuthor =
    document.getElementById("modalAuthor");
const modalCategory =
    document.getElementById("modalCategory");
const borrowBtn =
    document.getElementById("borrowBtn");
function openBook(id) {
    const book =
        books.find(book => book.id === id);
    if (!book) return;
    modalIcon.textContent =
        book.icon;
    modalTitle.textContent =
        book.title;
    modalAuthor.textContent =
        "by " + book.author;
    modalCategory.textContent =
        book.category;
    modal.style.display =
        "flex";
}
closeModal.addEventListener(
    "click",
    () => {

        modal.style.display =
            "none";
    }
);
window.addEventListener(
    "click",
    event => {
        if (event.target === modal) {
            modal.style.display =
                "none";
        }
    }
);
borrowBtn.addEventListener(
    "click",
    () => {
        showToast(
            "Reading session started 📖"
        );
        modal.style.display =
            "none";
    }
);
const themeBtn =
    document.getElementById("themeBtn");
themeBtn.addEventListener(
    "click",
    () => {
        document.body.classList.toggle(
            "dark"
        );
        if (
            document.body.classList.contains("dark")
        ) {
            themeBtn.textContent =
                "☀️";
            localStorage.setItem(
                "booknestTheme",
                "dark"
            );
        } else {
            themeBtn.textContent =
                "🌙";
            localStorage.setItem(
                "booknestTheme",
                "light"
            );
        }
    }
);
const savedTheme =
    localStorage.getItem(
        "booknestTheme"
    );
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent =
        "☀️";
}
function showToast(message) {
    const toast =
        document.getElementById("toast");
    toast.textContent =
        message;
    toast.classList.add("show");
    setTimeout(
        () => {
            toast.classList.remove(
                "show"
            );
        },
        2500
    );
}
displayBooks();