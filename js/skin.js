(() => {

    window.addEventListener('load', () => {
        
        // menu btn toggle overlay
        const menuBtn = document.querySelector('.menu-btn');
        const overlay = document.querySelector('.overlay');
        const header = document.querySelector('header');
        const headerWrap = document.querySelector('.header-wrap');
        
        function overlayHandler(){
            this.classList.toggle('on');
            overlay.classList.toggle('on');
            header.classList.toggle('on');
            headerWrap.classList.toggle('on');
            
            if(overlay.classList.contains('on')){
                document.body.style.overflowY = 'hidden';
            } else {
                document.body.style.overflowY = 'auto';
            }
            
        }

        menuBtn.addEventListener('click', overlayHandler);
    });

})();