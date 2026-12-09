document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('cta-button');
    const contactForm = document.getElementById('contact-form');

    // Handle CTA Button Click
    ctaButton.addEventListener('click', () => {
        alert('Welcome! This is a demonstration of the Call to Action button.');
        console.log('CTA button clicked');
    });

    // Handle Form Submission
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        console.log('Form submitted:', { name, email, message });
        
        // Simulate sending data or showing success message
        alert(`Thank you, ${name}! Your message has been sent.`);
        contactForm.reset();
    });

    console.log('Site JavaScript loaded and initialized.');
});
