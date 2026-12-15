
const books = [
  {
    id: 1,
    name: "พื้นฐานคอมพิวเตอร์",
    category: "เทคโนโลยี",
    icon: "💻"
  },
  {
    id: 2,
    name: "การเขียนโปรแกรมเบื้องต้น",
    category: "เทคโนโลยี",
    icon: "👨‍💻"
  },
  {
    id: 3,
    name: "โลกของวิทยาศาสตร์",
    category: "วิทยาศาสตร์",
    icon: "🔬"
  },
  {
    id: 4,
    name: "ภาษาอังกฤษพื้นฐาน",
    category: "ภาษา",
    icon: "📘"
  },
  {
    id: 5,
    name: "พัฒนาตนเอง",
    category: "ทั่วไป",
    icon: "📖"
  },
  {
    id: 6,
    name: "ความรู้เกี่ยวกับ AI",
    category: "เทคโนโลยี",
    icon: "🤖"
  }
];

let borrowed = JSON.parse(
  localStorage.getItem("borrowedBooks") || "[]"
);

let selectedCategory = "ทั้งหมด";

const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const borrowList = document.getElementById("borrowList");

function renderBooks() {
  const keyword = searchInput.value.toLowerCase();

  const filtered = books.filter(book => {
    const matchName = book.name.toLowerCase().includes(keyword);
    const matchCategory =
      selectedCategory === "ทั้งหมด" ||
      book.category === selectedCategory;

    return matchName && matchCategory;
  });

  bookList.innerHTML = "";

  if (filtered.length === 0) {
    bookList.innerHTML = "<p>ไม่พบหนังสือที่ค้นหา</p>";
    return;
  }

  filtered.forEach(book => {
    const isBorrowed = borrowed.includes(book.id);

    const card = document.createElement("div");
    card.className = "book-card";

    const cover = document.createElement("div");
    cover.className = "book-cover";
    cover.textContent = book.icon;

    const title = document.createElement("h3");
    title.textContent = book.name;

    const category = document.createElement("p");
    category.textContent = "หมวดหมู่: " + book.category;

    const button = document.createElement("button");
    button.className = "borrow-btn";
    button.textContent = isBorrowed ? "ยืมแล้ว" : "ยืมหนังสือ";
    button.disabled = isBorrowed;

    button.addEventListener("click", () => {
      borrowBook(book.id);
    });

    card.append(cover, title, category, button);
    bookList.appendChild(card);
  });
}

function borrowBook(id) {
  if (borrowed.includes(id)) return;

  borrowed.push(id);
  saveBorrowed();
  renderBooks();
  renderBorrowed();

  alert("ยืมหนังสือสำเร็จ!");
}

function returnBook(id) {
  borrowed = borrowed.filter(bookId => bookId !== id);

  saveBorrowed();
  renderBooks();
  renderBorrowed();

  alert("คืนหนังสือสำเร็จ!");
}

function saveBorrowed() {
  localStorage.setItem(
    "borrowedBooks",
    JSON.stringify(borrowed)
  );
}

function renderBorrowed() {
  borrowList.innerHTML = "";

  if (borrowed.length === 0) {
    borrowList.textContent = "ยังไม่มีรายการยืมหนังสือ";
    return;
  }

  borrowed.forEach(id => {
    const book = books.find(item => item.id === id);
    if (!book) return;

    const item = document.createElement("div");
    item.className = "borrow-item";

    const title = document.createElement("span");
    title.textContent = "📚 " + book.name;

    const button = document.createElement("button");
    button.className = "return-btn";
    button.textContent = "คืนหนังสือ";

    button.addEventListener("click", () => {
      returnBook(id);
    });

    item.append(title, button);
    borrowList.appendChild(item);
  });
}

searchInput.addEventListener("input", renderBooks);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    document.querySelectorAll(".filter").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    renderBooks();
  });
});

renderBooks();
renderBorrowed();
