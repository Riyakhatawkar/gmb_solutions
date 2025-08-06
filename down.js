 // JavaScript for Scroll Animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, {
            threshold: 0.1
        });

        const hiddenElements = document.querySelectorAll('.hidden');
        hiddenElements.forEach((el) => observer.observe(el));

        // --- Interactive Service Card Spotlight ---
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        // Get the position of the card relative to the viewport
        const rect = card.getBoundingClientRect();
        
        // Calculate the mouse position relative to the card
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Set the CSS variables for the spotlight position
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});
// --- Interactive Service Unfold (Accordion) ---
// --- Interactive Split-Screen Services Interface ---
document.addEventListener('DOMContentLoaded', () => {
    // Corrected selectors to match your HTML classes
    const tabs = document.querySelectorAll('.service-tabs li');
    const contentPanels = document.querySelectorAll('.service-content-panel');
    const tabIndicator = document.querySelector('.service-tabs .tab-indicator');

    // Function to handle activating a service tab and its content
    function activateService(serviceId) {
        let activeTab;
        
        // Loop through all tabs to set the active one
        tabs.forEach(tab => {
            const isMatch = tab.dataset.service === serviceId;
            tab.classList.toggle('active', isMatch);
            if (isMatch) {
                activeTab = tab; // Store the currently active tab
            }
        });
        
        // Loop through all content panels to show the correct one
        contentPanels.forEach(panel => {
            const isMatch = panel.id === serviceId;
            panel.classList.toggle('active', isMatch);
        });

        // --- This is the logic to move the indicator ---
        if (activeTab && tabIndicator) {
            // Set the top position of the indicator to the top of the active tab
            tabIndicator.style.top = `${activeTab.offsetTop}px`;
            // Set the height of the indicator to the height of the active tab
            tabIndicator.style.height = `${activeTab.offsetHeight}px`;
        }
    }

    // Add a click event listener to each tab
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // When a tab is clicked, call activateService with its 'data-service' value
            activateService(tab.dataset.service);
        });
    });

    // --- Initialization ---
    // On page load, automatically activate the first tab
    if (tabs.length > 0) {
        // Find the first tab that has the 'active' class in the HTML, or default to the very first tab
        const initialActiveTab = document.querySelector('.service-tabs li.active') || tabs[0];
        activateService(initialActiveTab.dataset.service);
    }
});
// --- "Aurora Glass Timeline" for Why Us section ---
document.addEventListener('DOMContentLoaded', () => {
    // Check if the narrative container exists before running the script
    if (document.querySelector('.scrolling-narrative-container')) {
        
        const textBlocks = document.querySelectorAll('.text-block');
        const glow = document.querySelector('.aurora-glow');
        
        const narrativeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const graphicId = entry.target.dataset.graphic;
                const graphicToShow = document.getElementById(graphicId);
                const newColor = entry.target.dataset.color;

                if (entry.isIntersecting) {
                    // Highlight the active text block and its node
                    entry.target.classList.add('is-active');
                    
                    // Show the correct graphic
                    if (graphicToShow) {
                        graphicToShow.classList.add('active');
                    }
                    
                    // Change the aurora glow color
                    if (glow && newColor) {
                        glow.style.background = newColor;
                    }

                } else {
                    // De-highlight the text block and node
                    entry.target.classList.remove('is-active');
                    
                    // Hide the graphic
                    if (graphicToShow) {
                        graphicToShow.classList.remove('active');
                    }
                }
            });
        }, { 
            root: null, // observes intersections relative to the viewport
            threshold: 0.6 // Trigger when 60% of the text block is visible
        });

        textBlocks.forEach(block => {
            narrativeObserver.observe(block);
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.pricing-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});
/* ========================================================= */
/* --- FAQ ACCORDION SCRIPT --- */
/* ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Optional: Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});
