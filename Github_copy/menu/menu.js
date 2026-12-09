document.addEventListener('DOMContentLoaded', function() {
    const continueButton = document.getElementById('continue-btn');
    
    if (continueButton) {
        continueButton.addEventListener('click', function(e) {
            e.preventDefault();
            // Navigate to site.html using relative path
            window.location.href = '../Site/site.html';
        });
        
        continueButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        continueButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }
});
