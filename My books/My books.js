let menubtn = document.getElementById('menu-btn');
let anavbar = document.getElementById('a-navbar');
let content = document.getElementById('content');
let cards = document.getElementById('cards');
let saved = JSON.parse(localStorage.getItem('myBooks')) || [];

menubtn.addEventListener('click', () => {
  anavbar.classList.toggle('show');
  content.style.paddingTop = anavbar.classList.contains('show')
    ? anavbar.offsetHeight + 'px'
    : '10px';
});


function renderBooks() {
  cards.innerHTML = ''; 

  if (saved.length === 0) {
    cards.innerHTML = `<p class="empty">No books added yet 📚</p>`;
    return;
  }
  saved.forEach((book, index) => {
    let card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${book.img}">
      <h3>${book.title}</h3>
      <p>${book.desc}</p>
      <div class="buttons">
        <a class="download" onclick="deleteBook(${index})">Delete</a>
        <a class="download" href="${book.downloadLink}" download>Download</a>
      </div>
    `;
    cards.appendChild(card);
  });
}


function deleteBook(index) {
  if (confirm("Are you sure you want to delete this book?")) {
    saved.splice(index, 1);
    localStorage.setItem('myBooks', JSON.stringify(saved));
    renderBooks();
  }  
}


renderBooks();
