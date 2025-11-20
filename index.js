    let myLibrary= [];
 
 
 
 
 function Book(title, author, pages, read) {
  this.id= crypto.randomUUID();   
  this.title = title;  
  this.author = author;
  this.pages = pages;
  this.read = read;
   
 }

 Book.prototype.toggleRead = function () {
  this.read = !this.read;
};


  function addBookToLibrary(title, author, pages, read){
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
      

    console.log('book added:', newBook);
    console.log('current Library:', myLibrary);
}

   function removeBook(id) {
  // keep all books except the one with matching id
  myLibrary = myLibrary.filter((book) => book.id !== id);
  displayBooks();
}


  function displayBooks() {
    const container = document.getElementById('book-container');
    container.innerHTML = ''; // Clear previous content
        
    myLibrary.forEach ((book) => {
        const card = document.createElement('div');
        card.classList.add("book-card");
        card.dataset.id = book.id;

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p> <strong>Author:</strong> ${book.author}</p>
            <p> <strong>Pages:</strong> ${book.pages}</p>
      <p> <strong>Status:</strong>${book.read ? 'yes' : 'no'} </p>
      <p> <small>ID: ${book.id}</small></p>
      <button class="toggle-read-btn">${book.read ? 'Mark unread' : 'Mark read'}</button>
      <button class="remove-btn">Remove</button>

    `;

        document.getElementById("new-book-btn").addEventListener("click", () => {
  document.getElementById("book-form").style.display = "block";
});
     
    form.addEventListener("submit", function(event) {
  event.preventDefault(); // prevents unwanted refresh
});

    const toggleBtn = card.querySelector('.toggle-read-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        // Use the existing prototype method to flip state
        if (typeof book.toggleRead === 'function') {
          book.toggleRead();
          displayBooks();
        }
      });
    }

    const removeBtn = card.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
      removeBook(book.id);
    });


        container.appendChild(card);
    });
  }

  const form = document.getElementById("book-form");
const newBookBtn = document.getElementById("new-book-btn");

newBookBtn.addEventListener("click", () => {
  form.style.display =
    form.style.display === "none" ? "block" : "none";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

   const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;
   
  addBookToLibrary(title, author, pages, read);

  form.reset();
    form.style.display = "none";

   
    displayBooks();
});

 
  
