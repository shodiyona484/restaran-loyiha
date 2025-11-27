const tabs = document.querySelectorAll('.tabheader__item');
const tabContent = document.querySelectorAll('.tab_content');
const tabParent = document.querySelector('.tabheader__items');   

function tabHideContent() {
    tabContent.forEach(item => {
        item.style.display = 'none';
    });

    tabs.forEach(item => {
        item.classList.remove('tabheader__item_active');
    });
}
tabHideContent() 

function show(index){
    tabContent[index].style.display = 'flex'
    tabs[index].classList.add('tabheader__item_active')
    // tabContent[index].classList.add('anime')
}
show(0)         
tabHideContent();
show(0);

// CLICK ORQALI TAB ALMASHTIRISH
tabParent.addEventListener('click', (event) => {
    if (event.target && event.target.classList.contains('tabheader__item')) {

        tabs.forEach((tab, index) => {
            if (event.target === tab) {
                tabHideContent();
                show(index);
            }
        });
    }
});


const modalOpen = document.querySelectorAll('.phone')
const modal = document.querySelector('.modal')
const modalClose = document.querySelector('.modal__close')


modalOpen.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
        modal.classList.add('show' ,'anime')
        modal.classList.remove('hide')
       
    })
})


modalClose.addEventListener("click" , ()=>{
     modal.classList.remove('show')
      modal.classList.add('hide')
})