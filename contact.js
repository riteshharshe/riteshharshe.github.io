// Sends the contact form without leaving the page.
// Without JavaScript the form still works and shows Formspree's own thank-you page.
document.addEventListener('DOMContentLoaded', function () {
    var form = document.querySelector('.contact-form');
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button');

    function show(text, failed) {
        status.textContent = text;
        status.classList.toggle('error', failed);
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        button.disabled = true;
        show('Sending…', false);

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        }).then(function (response) {
            if (!response.ok) throw new Error('Form service returned ' + response.status);
            form.reset();
            show('Thanks, your message was sent.', false);
        }).catch(function () {
            show('Sorry, your message could not be sent. Please email me instead.', true);
        }).then(function () {
            button.disabled = false;
        });
    });
});
