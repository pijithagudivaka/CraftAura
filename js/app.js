// Global State
let cart = [];
let wishlist = [];

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    // Setup Custom Cursor
    initCursor();
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const overlay = document.querySelector('.mobile-menu-overlay');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        overlay.classList.toggle('active');
    }

    menuBtn.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Initial Route Render
    const initialRoute = window.location.hash.replace('#', '') || 'home';
    updateUserUI(); // Set correct navbar based on currentUser state
    setupInteractionListeners(); // Global listeners
    navigateTo(initialRoute); // Uses window.navigateTo from router.js
});

// Cursor logic
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    // Detect touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Add a slight delay for follower
        setTimeout(() => {
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }, 50);
    });
}

// Global Event Delegation for links
document.body.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-route]');
    if (link) {
        e.preventDefault();
        const route = link.getAttribute('data-route');
        
        // Handle categories clicked from footer
        if (link.hasAttribute('data-category')) {
            window.sessionStorage.setItem('initialShopCategory', link.getAttribute('data-category'));
        } else {
            window.sessionStorage.removeItem('initialShopCategory');
        }

        history.pushState(null, '', '#' + route);
        navigateTo(route);
    }
});

// Update Cart/Wishlist UI
function updateBadges() {
    document.querySelector('.badge-cart').textContent = cart.length;
    document.querySelector('.badge-wishlist').textContent = wishlist.length;
}

// Global scope functions for Add to Cart / Wishlist
window.addToCart = function(productId) {
    const product = appData.products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateBadges();
        
        // Show lightweight toast notification
        showToast(`Added ${product.title} to collection`, 'success');
    }
}

window.toggleWishlist = function(productId) {
    const index = wishlist.findIndex(id => id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Removed from wishlist', 'info');
    } else {
        wishlist.push(productId);
        showToast('Added to wishlist', 'success');
    }
    updateBadges();
}

function showToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerText = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Set up listeners for dynamically injected content
function setupInteractionListeners() {
    // Detail page "Add to Cart" button
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            if (id) addToCart(id);
        });
    });

    document.querySelectorAll('.wishlist-btn-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            if (id) {
                toggleWishlist(id);
                // Toggle filled icon visually based on state
                e.currentTarget.classList.toggle('active', wishlist.includes(id));
            }
        });
    });
}

// Logic specifically for Shop page filters/sorting
window.setupShopFilters = function() {
    const filterBtns = document.querySelectorAll('.category-filter button');
    const sortSelect = document.getElementById('sort-select');
    let currentCategory = window.sessionStorage.getItem('initialShopCategory') || 'all';
    
    // Set initial active state if coming from footer link
    if (currentCategory !== 'all') {
        filterBtns.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`.category-filter button[data-filter="${currentCategory}"]`);
        if(activeBtn) activeBtn.classList.add('active');
    }

    function renderFiltered() {
        let filtered = appData.products;
        
        // Filter by category
        if (currentCategory !== 'all') {
            filtered = filtered.filter(p => p.category === currentCategory);
        }
        
        // Sort
        const sortBy = sortSelect ? sortSelect.value : 'popular';
        if (sortBy === 'price-low') {
            filtered.sort((a,b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            filtered.sort((a,b) => b.price - a.price);
        } else if (sortBy === 'newest') {
            filtered.sort((a,b) => (a.isNew === b.isNew) ? 0 : a.isNew ? -1 : 1);
        } else if (sortBy === 'rating') {
            filtered.sort((a,b) => b.rating - a.rating);
        } else if (sortBy === 'popular') {
            filtered.sort((a,b) => (a.popular === b.popular) ? 0 : a.popular ? -1 : 1);
        }
        
        const grid = document.getElementById('shop-grid');
        if(grid) {
            grid.innerHTML = filtered.map(renderProductCard).join('');
        }
    }

    // Attach Category Event Listeners
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentCategory = e.currentTarget.getAttribute('data-filter');
            renderFiltered();
        });
    });

    // Attach Sort Event Listener
    if(sortSelect) {
        sortSelect.addEventListener('change', renderFiltered);
    }

    // Initial render
    renderFiltered();
};

/* =========================================
   MARKETPLACE AUTHENTICATION & LOGIC
   ========================================= */

window.toggleAuthModal = function() {
    const modal = document.getElementById('auth-modal');
    // If not logged in and trying to open via user icon
    if (!currentUser && modal) {
        modal.classList.toggle('active');
    } else {
        // Toggle dropdown
        document.getElementById('user-dropdown').classList.toggle('active');
    }
};

// Close dropdown if clicked outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu-wrapper') && !e.target.closest('.modal-overlay')) {
        const drop = document.getElementById('user-dropdown');
        if (drop && drop.classList.contains('active')) {
            drop.classList.remove('active');
        }
    }
});

window.switchAuthTab = function(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    
    document.querySelector(`[onclick="switchAuthTab('${tab}')"]`).classList.add('active');
    document.getElementById(`${tab}-form`).classList.add('active');
};

window.handleLogin = function(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    
    // Mock login logic
    const isArtist = email.includes('artist');
    currentUser = {
        id: 'u' + Date.now(),
        name: isArtist ? 'Elena Rossi' : 'Demo User',
        email: email,
        role: isArtist ? 'artist' : 'customer',
        artistId: isArtist ? 'a1' : null
    };
    
    document.getElementById('auth-modal').classList.remove('active');
    updateUserUI();
    showToast('Logged in successfully', 'success');
};

window.handleSignup = function(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const isArtist = document.getElementById('signup-is-artist').checked;
    
    let newArtistId = null;
    if (isArtist) {
        newArtistId = 'a' + Date.now();
        appData.artists.push({
            id: newArtistId,
            name: name,
            specialty: 'Independent Creator',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            bio: 'New member of the CraftAura community.',
            followers: 0,
            isFeatured: false,
            isUserFollowing: false
        });
    }

    currentUser = {
        id: 'u' + Date.now(),
        name: name,
        email: email,
        role: isArtist ? 'artist' : 'customer',
        artistId: newArtistId
    };
    
    document.getElementById('auth-modal').classList.remove('active');
    updateUserUI();
    showToast('Account created successfully', 'success');
    
    if (isArtist) navigateTo('dashboard');
};

window.logoutUser = function() {
    currentUser = null;
    document.getElementById('user-dropdown').classList.remove('active');
    updateUserUI();
    showToast('Logged out', 'info');
    navigateTo('home');
};

function updateUserUI() {
    const body = document.body;
    body.classList.remove('logged-in', 'role-artist', 'role-customer');
    
    if (currentUser) {
        body.classList.add('logged-in');
        body.classList.add(`role-${currentUser.role}`);
        
        document.getElementById('drop-user-name').textContent = currentUser.name;
        document.getElementById('drop-user-role').textContent = currentUser.role;
    } else {
        document.getElementById('drop-user-name').textContent = 'Guest';
        document.getElementById('drop-user-role').textContent = 'Not logged in';
    }
}

// Artist Logic
window.uploadProduct = function(e) {
    e.preventDefault();
    if (!currentUser || currentUser.role !== 'artist') return;
    
    const title = document.getElementById('up-title').value;
    const category = document.getElementById('up-cat').value;
    const price = parseFloat(document.getElementById('up-price').value);
    const desc = document.getElementById('up-desc').value;
    
    const newProduct = {
        id: 'p' + Date.now(),
        title: title,
        category: category,
        price: price,
        image: 'https://images.unsplash.com/photo-1544964121-6d73f32de4ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1544964121-6d73f32de4ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        artist: currentUser.name,
        artistId: currentUser.artistId,
        description: desc,
        popular: false,
        isNew: true,
        status: 'pending', // Requires admin approval
        rating: 0,
        reviews: []
    };
    
    appData.products.unshift(newProduct);
    showToast('Product submitted for review!', 'success');
    navigateTo('dashboard');
};

window.deleteProduct = function(id) {
    if(!confirm("Are you sure you want to remove this listing?")) return;
    appData.products = appData.products.filter(p => p.id !== id);
    showToast('Listing removed', 'info');
    navigateTo('dashboard');
};

// Community Logic
window.toggleFollow = function(artistId) {
    if (!currentUser) return toggleAuthModal();
    
    const artist = appData.artists.find(a => a.id === artistId);
    if (!artist) return;
    
    artist.isUserFollowing = !artist.isUserFollowing;
    artist.followers += artist.isUserFollowing ? 1 : -1;
    
    // Rerender view if necessary
    navigateTo('artist', artistId);
};

window.submitReview = function(e, productId) {
    e.preventDefault();
    if (!currentUser) return toggleAuthModal();
    
    const text = document.getElementById('review-text').value;
    const rating = document.getElementById('review-rating').value;
    
    const product = appData.products.find(p => p.id === productId);
    if (product) {
        product.reviews.unshift({
            id: 'r' + Date.now(),
            user: currentUser.name,
            rating: parseInt(rating),
            date: new Date().toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}),
            text: text
        });
        
        // Update average
        const total = product.reviews.reduce((acc, r) => acc + r.rating, 0);
        product.rating = (total / product.reviews.length).toFixed(1);
        
        showToast('Review submitted!', 'success');
        navigateTo('product', productId);
    }
};
