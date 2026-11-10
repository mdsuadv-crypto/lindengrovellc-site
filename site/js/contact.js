/* Contact form: submits to Web3Forms, which emails the message to the address
   registered with the access key. Without JavaScript the form still submits
   normally (the browser posts to Web3Forms directly). */
(function () {
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;
  var button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = 'Sending...';
    button.disabled = true;

    fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.success) {
          form.reset();
          status.className = 'form-status ok';
          status.textContent = 'Thank you. Your message has been sent and we will reply soon.';
        } else {
          throw new Error((data && data.message) || 'Send failed');
        }
      })
      .catch(function () {
        status.className = 'form-status err';
        status.textContent = 'Sorry, that did not go through. Please email mattsiple@lindengrovellc.com directly.';
      })
      .then(function () { button.disabled = false; });
  });
})();
