const faders = document.querySelectorAll(".fade");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

faders.forEach(fade => observer.observe(fade));

// FAQ Accordion Functionality
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// Typing Animation Enhancement
const typingText = document.querySelector('.typing-text');
const cursor = document.querySelector('.cursor');

if (typingText) {
    // Restart typing animation on hover
    typingText.parentElement.addEventListener('mouseenter', () => {
        typingText.style.animation = 'none';
        cursor.style.animation = 'none';
        
        setTimeout(() => {
            typingText.style.animation = 'typing 3.5s steps(7, end) forwards, blink 0.75s step-end infinite';
            cursor.style.animation = 'cursorBlink 1s step-end infinite';
        }, 10);
    });
}
