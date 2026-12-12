document.addEventListener('DOMContentLoaded', () => {
    const navLinksContainer = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');
    
    // Create sliding background
    const slidingBg = document.createElement('div');
    slidingBg.classList.add('sliding-bg');
    navLinksContainer.appendChild(slidingBg);

    // Move background based on active link
    function moveBackground(element) {
        const elementRect = element.getBoundingClientRect();
        const containerRect = navLinksContainer.getBoundingClientRect();
        const leftPos = elementRect.left - containerRect.left;
        
        slidingBg.style.width = `${elementRect.width}px`;
        slidingBg.style.transform = `translateX(${leftPos}px)`;
    }

    // Initial setup
    const activeLink = document.querySelector('.nav-links a.active');
    if (activeLink) {
        setTimeout(() => moveBackground(activeLink), 50); 
    }

    // Click handling
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            links.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            moveBackground(this);
        });
    });
});