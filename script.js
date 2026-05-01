// Mobile Menu Toggle
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const navMenu = document.getElementById('navMenu');

openMenu.addEventListener('click', () => {
    navMenu.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    navMenu.classList.remove('active');
});

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Prevent the "#" from jumping the page to the top
        e.preventDefault(); 
        
        const parent = link.parentElement;
        const arrow = link.querySelector('.arrow-icon');
        
        // Toggle the 'open' class on the container
        parent.classList.toggle('open');

        // Rotate the arrow icon
        if (parent.classList.contains('open')) {
            arrow.style.transform = 'rotate(180deg)';
        } else {
            arrow.style.transform = 'rotate(0deg)';
        }
    });
});

// Close dropdowns when clicking anywhere else on the screen
window.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
        document.querySelectorAll('.nav-dropdown').forEach(d => {
            d.classList.remove('open');
            const arrow = d.querySelector('.arrow-icon');
            if(arrow) arrow.style.transform = 'rotate(0deg)';
        });
    }
});
