const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {

    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    header.addEventListener('click', () => {

        const isOpen = header.getAttribute('aria-expanded') === 'true';

        // Toggle accordion state
        header.setAttribute('aria-expanded', !isOpen);

        // Toggle content visibility
        content.classList.toggle('active');

    });

});