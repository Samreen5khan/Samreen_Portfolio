document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('testimonial-form');
  const formStatus = document.getElementById('form-status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // your logic...

    const formData = new FormData(form);
    const name = formData.get('name');
    // const email = formData.get('email');
    const message = formData.get('message');

  // simple extra check
  if (!name.trim() || !message.trim()) {
    formStatus.textContent = 'Please fill in all fields.';
    formStatus.style.color = 'red';
    return;
  }

  emailjs.sendForm('service_bucvwoy', 'template_nj7r71g', form)
    .then(function (response) {
      console.log('SUCCESS!', response.status, response.text);
    }, function(error) {
      console.log('FAILED...', error);
    });

    alert("Thank you for your FeedBack!");
  // here you could send with fetch() to your backend / service
  // fetch('/api/testimonials', { method: 'POST', body: formData })

//   formStatus.textContent = 'Thank you for your testimonial!';
//   formStatus.style.color = 'green';
  form.reset();

  });
});

// const form = document.getElementById('testimonial-form');
// const formstatus = document.getElementById('form-status');

// form.addEventListener('submit', function (e) {
//   e.preventDefault(); // stop page reload

//   const formData = new FormData(form);
//   const name = formData.get('name');
//   const email = formData.get('email');
//   const message = formData.get('message');

//   // simple extra check
//   if (!name.trim() || !email.trim() || !message.trim()) {
//     formstatus.textContent = 'Please fill in all fields.';
//     formstatus.style.color = 'red';
//     return;
//   }

//   // here you could send with fetch() to your backend / service
//   // fetch('/api/testimonials', { method: 'POST', body: formData })

//   formstatus.textContent = 'Thank you for your testimonial!';
//   formstatus.style.color = 'green';
//   form.reset();
// });
