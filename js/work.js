// Projects
const workBtnContainer = document.querySelector('.work-categories');
const contentContainer = document.querySelector('.work-content');
const projects = document.querySelectorAll('.project');

workBtnContainer.addEventListener('click', (e) => {
    const filter = e.target.dataset.filter || e.target.parentNode.dataset.filter;
    if(filter == null){
        return; 
    }

    //remove selection form the previous item and select the new item
    const active = document.querySelector('.category-btn.selected');
    active.classList.remove('selected');
    const target =
     e.target.nodeName === 'BUTTON' ? e.target : e.target.parentNode;
     target.classList.add('selected');

     contentContainer.classList.add('anim-out');
    
    setTimeout(() => {
        projects.forEach((project) => {
            console.log(project.dataset.type);
            if(filter ==='*' || filter === project.dataset.type){
                project.classList.remove('invisible');
            } else{ 
                project.classList.add('invisible');
            }
        });
        contentContainer.classList.remove('anim-out');
    }, 300);
});