const form = document.querySelector('.contact-form');
const statusText = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusText.textContent = 'Thanks! This is a demo, so no message was sent.';
    form.reset();
} );

