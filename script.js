document.addEventListener('DOMContentLoaded', function () {
    const caseStudies = [
        {
            title: 'Project One',
            description: 'A brief description of the project, its challenges, and the solutions provided.',
            image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60'
        },
        {
            title: 'Project Two',
            description: 'A brief description of the project, its challenges, and the solutions provided.',
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60'
        },
        {
            title: 'Project Three',
            description: 'A brief description of the project, its challenges, and the solutions provided.',
            image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60'
        }
    ];

    const clients = [
        { name: 'Client A', logo: 'https://via.placeholder.com/150x80' },
        { name: 'Client B', logo: 'https://via.placeholder.com/150x80' },
        { name: 'Client C', logo: 'https://via.placeholder.com/150x80' },
        { name: 'Client D', logo: 'https://via.placeholder.com/150x80' }
    ];

    const testimonials = [
        {
            quote: 'This is a fantastic service! Highly recommended.',
            author: 'John Doe, CEO of Company X'
        },
        {
            quote: 'The team was professional, and the results were outstanding.',
            author: 'Jane Smith, Marketing Director at Company Y'
        }
    ];

    const caseStudiesContainer = document.querySelector('#case-studies .row');
    caseStudies.forEach(project => {
        const projectCard = `
            <div class="col-md-4 mb-4">
                <div class="card">
                    <img src="${project.image}" class="card-img-top" alt="${project.title}">
                    <div class="card-body">
                        <h5 class="card-title">${project.title}</h5>
                        <p class="card-text">${project.description}</p>
                        <a href="#" class="btn btn-primary">View Details</a>
                    </div>
                </div>
            </div>
        `;
        caseStudiesContainer.innerHTML += projectCard;
    });

    const clientsContainer = document.querySelector('#clients .row');
    clients.forEach(client => {
        const clientLogo = `
            <div class="col-md-3 mb-4 text-center">
                <img src="${client.logo}" alt="${client.name}" class="img-fluid">
            </div>
        `;
        clientsContainer.innerHTML += clientLogo;
    });

    const testimonialsContainer = document.querySelector('#testimonials .row');
    testimonials.forEach(testimonial => {
        const testimonialCard = `
            <div class="col-md-6 mb-4">
                <div class="card">
                    <div class="card-body">
                        <p class="card-text">"${testimonial.quote}"</p>
                        <footer class="blockquote-footer">${testimonial.author}</footer>
                    </div>
                </div>
            </div>
        `;
        testimonialsContainer.innerHTML += testimonialCard;
    });

     // Handle email and phone reveal
    const emailLink = document.getElementById('show-email');
    const phoneLink = document.getElementById('show-phone');
    const emailDiv = document.getElementById('my-email');
    const phoneDiv = document.getElementById('phone');

    if (emailLink && emailDiv) {
        emailLink.addEventListener('click', function (e) {
            e.preventDefault();
            emailDiv.classList.toggle('d-none');
        });
    }

    if (phoneLink && phoneDiv) {
        phoneLink.addEventListener('click', function (e) {
            e.preventDefault();
            phoneDiv.classList.toggle('d-none');
        });
    }


    // === EmailJS Configuration ===
    const SERVICE_ID = "service_lnrv3g9"; // Remplace par ton vrai ID
    const TEMPLATE_ID = "template_cpwcd9g";
    const PUBLIC_KEY = "IH0Mh0kqHJe4R79de";

    if (typeof emailjs !== 'undefined') {
        emailjs.init(PUBLIC_KEY);

        const form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();

                const templateParams = {
                    user_name: document.getElementById('user-name').value,
                    user_email: document.getElementById('user-email').value,
                    message: document.getElementById('user-message').value,
                    reply_to: document.getElementById('user-email').value
                };

                console.log("Nom :", document.getElementById('user-name').value);
                console.log("Email :", document.getElementById('user-email').value);
                console.log("Message :", document.getElementById('user-message').value);

                emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
                    .then(function (response) {
                        alert("Message envoyé avec succès !");
                        form.reset();
                    }, function (error) {
                        alert("Erreur lors de l'envoi du message : " + error.text);
                    });
            });
        }
    } else {
        console.error("EmailJS n’est pas chargé correctement.");
    }
});





