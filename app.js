const config = {
    contactNum: '+91 97269 46597',
    contactEmail: 'info@cravingshub.com',
    contactAddress: 'Near bus stand, Junagadh - Gujarat'
};

document.addEventListener('DOMContentLoaded', () => {
    // Determine the current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Check Authentication state
    setupAuthentication(currentPage);
    
    // Setup Navigation and Footer dynamically if elements exist
    updateDynamicInfo();
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });
});

function setupAuthentication(currentPage) {
    const user = sessionStorage.getItem('foodWebUser');
    
    // Protect routes (only index.html is accessible without login)
    if (!user && currentPage !== 'index.html' && currentPage !== '') {
        window.location.href = 'index.html';
        return;
    }

    // If logged in and on index page, redirect to home
    if (user && (currentPage === 'index.html' || currentPage === '')) {
        window.location.href = 'home.html';
        return;
    }

    // Setup navbar user display
    const greetingEl = document.getElementById('userGreeting');
    const authActionEl = document.getElementById('authAction');
    
    if (user && greetingEl && authActionEl) {
        greetingEl.textContent = `Hello.. ${user}`;
        authActionEl.innerHTML = `<button onclick="logout()" class="btn btn-outline" style="padding: 8px 16px; font-size: 0.9rem;">Logout</button>`;
    }
}

function handleRegistration(e) {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Basic Validation
    if (!fullName || !email || !password) {
        alert("All fields are required.");
        return;
    }
    
    // Save to session limit auth requirement
    sessionStorage.setItem('foodWebUser', fullName);
    
    // Redirect
    window.location.href = 'home.html';
}

function logout() {
    sessionStorage.removeItem('foodWebUser');
    window.location.href = 'index.html';
}

function updateDynamicInfo() {
    // Inject contact info where generic classes exist
    const phoneEls = document.querySelectorAll('.dynamic-phone');
    const emailEls = document.querySelectorAll('.dynamic-email');
    const addressEls = document.querySelectorAll('.dynamic-address');

    phoneEls.forEach(el => el.textContent = config.contactNum);
    emailEls.forEach(el => el.textContent = config.contactEmail);
    addressEls.forEach(el => el.textContent = config.contactAddress);
}

function showOrderAlert() {
    const overlay = document.getElementById('alertOverlay');
    const alertBox = document.getElementById('customAlert');
    
    if(overlay && alertBox) {
        overlay.classList.add('show');
        alertBox.classList.add('show');
    }
}

function closeOrderAlert() {
    const overlay = document.getElementById('alertOverlay');
    const alertBox = document.getElementById('customAlert');
    
    if(overlay && alertBox) {
        overlay.classList.remove('show');
        alertBox.classList.remove('show');
        
        // Redirect home after closing
        window.location.href = 'home.html';
    }
}

function submitOrder(e) {
    e.preventDefault();
    const name = document.getElementById('orderName').value.trim();
    const email = document.getElementById('orderEmail').value.trim();
    const contact = document.getElementById('orderContact').value.trim();
    const address = document.getElementById('orderAddress').value.trim();
    const pincode = document.getElementById('orderPincode').value.trim();
    
    if(!name || !email || !contact || !address || !pincode) {
        alert("Please fill all the order details.");
        return;
    }
    
    showOrderAlert();
}
