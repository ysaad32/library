let menubtn = document.getElementById('menu-btn');
let anavbar = document.getElementById('a-navbar');
let content = document.getElementById('content');
let card = document.getElementsByClassName('card');
menubtn.addEventListener('click', () => {
    anavbar.classList.toggle('show');
    if(anavbar.classList.contains('show')){
        content.style.paddingTop = anavbar.offsetHeight + 'px';
    }
    else{
        content.style.paddingTop = '10px';
    }
});

function addbook(button){
    if(button.textContent === 'This Book In Your Books'){
        return;
    }
    else{   
        const card = button.closest('.card');
        const img = card.querySelector('img').src;
        const title = card.querySelector('h3').textContent;
        const desc= card.querySelector('p').textContent;
        const downloadLink = card.querySelector('a.download').href;
        let saved = JSON.parse(localStorage.getItem('myBooks')) || [];

        const exists = saved.some(book => book.title === title);

        if(!exists){
        
        saved.push({img, title, desc, downloadLink});
        localStorage.setItem('myBooks', JSON.stringify(saved));
        
        
    }
        button.textContent = 'This Book In Your Books';
    }
}  