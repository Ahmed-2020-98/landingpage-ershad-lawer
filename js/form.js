/* ============================================
   MULTI-STEP FORM FUNCTIONALITY
   ============================================ */

// Form state
let currentStep = 1;
const totalSteps = 3;

// DOM Elements
const form = document.getElementById('lawyerRequestForm');
const progressFill = document.getElementById('progressFill');
const stepIndicators = document.querySelectorAll('.progress-step');

// Initialize form
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum date to today
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // Initialize form validation
    initFormValidation();
});

// Navigation functions
function nextStep() {
    if (!validateCurrentStep()) {
        return;
    }

    if (currentStep < totalSteps) {
        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        
        // Update indicators
        stepIndicators[currentStep - 1].classList.add('completed');
        stepIndicators[currentStep - 1].classList.remove('active');
        
        // Increment step
        currentStep++;
        
        // Show new step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        stepIndicators[currentStep - 1].classList.add('active');
        
        // Update progress bar
        updateProgressBar();
        
        // Scroll to top of form
        scrollToForm();
    }
}

function prevStep() {
    if (currentStep > 1) {
        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        stepIndicators[currentStep - 1].classList.remove('active');
        
        // Decrement step
        currentStep--;
        
        // Show previous step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        stepIndicators[currentStep - 1].classList.remove('completed');
        stepIndicators[currentStep - 1].classList.add('active');
        
        // Update progress bar
        updateProgressBar();
        
        // Scroll to top of form
        scrollToForm();
    }
}

function updateProgressBar() {
    const progress = (currentStep / totalSteps) * 100;
    progressFill.style.width = `${progress}%`;
}

function scrollToForm() {
    const formSection = document.getElementById('formSection');
    if (formSection) {
        const offset = 100;
        const elementPosition = formSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Validation functions
function validateCurrentStep() {
    const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const requiredFields = currentStepElement.querySelectorAll('[required]');
    
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            
            // Add shake animation
            field.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                field.style.animation = '';
            }, 500);
        } else {
            field.classList.remove('error');
        }
    });
    
    // Special validation for case type selection
    if (currentStep === 1) {
        const caseTypeSelected = currentStepElement.querySelector('input[name="caseType"]:checked');
        if (!caseTypeSelected) {
            isValid = false;
            
            // Show error message
            showNotification('يرجى اختيار نوع القضية', 'error');
        }
    }
    
    return isValid;
}

function initFormValidation() {
    // Remove error class on input
    const inputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('error');
        });
    });
    
    // Case type card selection
    const caseTypeCards = document.querySelectorAll('.case-type-card');
    caseTypeCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all cards
            caseTypeCards.forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked card
            this.classList.add('selected');
        });
    });
}

// Form submission
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateCurrentStep()) {
            return;
        }
        
        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Generate request number
        const requestNumber = generateRequestNumber();
        document.getElementById('requestNumber').textContent = requestNumber;
        
        // Show success message
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelector('.form-step[data-step="success"]').classList.add('active');
        
        // Update progress to 100%
        progressFill.style.width = '100%';
        stepIndicators.forEach(step => {
            step.classList.add('completed');
            step.classList.remove('active');
        });
        
        // Log data (in production, send to server)
        console.log('Form Data:', data);
        console.log('Request Number:', requestNumber);
        
        // Show success notification
        showNotification('تم إرسال طلبك بنجاح!', 'success');
        
        // Scroll to top
        scrollToForm();
    });
}

function generateRequestNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(Math.random() * 9000) + 1000;
    return `#ERS-${year}-${random}`;
}

// Notification function
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.form-notification');
    existingNotifications.forEach(n => n.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `form-notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideDown 0.3s ease;
    `;
    
    // Add animation keyframes
    if (!document.getElementById('notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.textContent = `
            @keyframes slideDown {
                from {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
            }
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Phone number formatting
const phoneInput = document.getElementById('clientPhone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('966')) {
            value = value.substring(3);
        }
        if (value.length > 9) {
            value = value.substring(0, 9);
        }
        e.target.value = value;
    });
}