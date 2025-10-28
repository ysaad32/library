let menubtn = document.getElementById('menu-btn');
let anavbar = document.getElementById('a-navbar');
let content = document.getElementById('content');
menubtn.addEventListener('click', () => {
    anavbar.classList.toggle('show');
    if(anavbar.classList.contains('show')){
        content.style.paddingTop = anavbar.offsetHeight + 'px';
    }
    else{
        content.style.paddingTop = '10px';
    }
});