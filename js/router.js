// Views
const views = {
    home: () => {
        // Products that are featured / popular
        const featuredProducts = appData.products.filter(p => p.status === 'approved' && p.popular).slice(0, 3);
        const newlyAdded = appData.products.filter(p => p.status === 'approved' && p.isNew).slice(0, 3);
        const productOfDay = appData.products[4]; // Walnut Candle Holder
        
        const featuredArtist = appData.artists.find(a => a.isFeatured) || appData.artists[0];

        return `
            <div class="page-container home-page">
                <!-- HERO SECTION -->
                <section class="hero section">
                    <div class="container">
                        <div class="hero-content">
                            <h1 class="h1-large">Every Piece <br><span>Tells a Story.</span></h1>
                            <p class="text-lead">Discover and support independent artisans. Shop curated handcrafted pottery, original paintings, and bespoke home decor, or join us to sell your own art.</p>
                            <div class="hero-actions">
                                <a href="#" data-route="shop" class="btn-primary"><span>Explore Marketplace</span></a>
                                <a href="#" data-route="artists" class="btn-outline"><span>Meet the Creators</span></a>
                            </div>
                        </div>
                        <div class="hero-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Handmade Pottery" class="hero-image">
                            <div class="hero-card">
                                <div class="card-info">
                                    <span class="badge-tag">Featured</span>
                                    <h4>Organic Clay Collection</h4>
                                    <p>By Master Potter Elena Rossi</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <!-- NEW MARKETPLACE SECTION: FEATURED ARTIST -->
                <section class="section pt-0">
                    <div class="container">
                        <div class="seller-profile-card">
                            <img src="${featuredArtist.image}" alt="${featuredArtist.name}">
                            <div style="flex-grow: 1;">
                                <span class="badge-tag" style="background:var(--color-terracotta); color:white; font-size: 0.7rem; padding: 4px 10px;">Artist of the Week</span>
                                <h4>${featuredArtist.name}</h4>
                                <p style="font-size:0.9rem; color:var(--color-brown-light);">${featuredArtist.specialty}</p>
                            </div>
                            <a href="#" data-route="artist" onclick="window.currentArtistId='${featuredArtist.id}'" class="btn-outline"><span>View Profile & Artworks</span></a>
                        </div>
                    </div>
                </section>

                <!-- FEATURED PRODUCTS -->
                <section class="featured-products section pt-0">
                    <div class="container">
                        <div class="section-header">
                            <h2 class="h2-medium">Curated Masterpieces</h2>
                            <a href="#" data-route="shop" class="link-forward">View All Works <span>→</span></a>
                        </div>
                        <div class="product-grid">
                            ${featuredProducts.map(renderProductCard).join('')}
                        </div>
                    </div>
                </section>

                <!-- NEWLY ADDED BY ARTISTS -->
                <section class="featured-products section pt-0">
                    <div class="container">
                        <div class="section-header">
                            <h2 class="h2-medium">Fresh from the Studios</h2>
                            <p class="text-lead" style="max-width: 400px; margin-bottom: 0;">Support independent artists instantly.</p>
                        </div>
                        <div class="product-grid">
                            ${newlyAdded.map(renderProductCard).join('')}
                        </div>
                    </div>
                </section>

                <!-- CRAFT OF THE DAY -->
                <section class="cod-section section">
                    <div class="container cod-container">
                        <div class="cod-image">
                            <img src="${productOfDay.image}" alt="${productOfDay.title}">
                        </div>
                        <div class="cod-content">
                            <span class="badge-tag">Craft of the Day</span>
                            <h2 class="h2-medium">${productOfDay.title}</h2>
                            <p class="artist-name">By <a href="#" data-route="artist" onclick="window.currentArtistId='${productOfDay.artistId}'" style="text-decoration: underline;">${productOfDay.artist}</a></p>
                            <p class="description">${productOfDay.description}</p>
                            <p class="price">$${productOfDay.price.toFixed(2)}</p>
                            <button class="btn-primary add-to-cart-btn" data-id="${productOfDay.id}"><span>Add to Cart</span></button>
                        </div>
                    </div>
                </section>

                <!-- BEHIND THE SCENES -->
                <section class="bts-section section">
                    <div class="container bts-container">
                        <div class="bts-content">
                            <h2 class="h2-medium">Build a Community</h2>
                            <p class="text-lead">CraftAura is more than a marketplace. It’s an ecosystem of creators and collectors.</p>
                            <p>From the raw earth shaped on the potter's wheel to the meticulous stroke of a palette knife, witness the slow, intentional process that brings our collections to life. We empower independent sellers to showcase their art directly to the world, providing tools to grow their brand.</p>
                            <a href="#" data-route="upload" class="btn-outline guest-only" onclick="toggleAuthModal()"><span>Start Selling</span></a>
                            <a href="#" data-route="upload" class="btn-outline seller-only"><span>Upload Art</span></a>
                        </div>
                        <div class="bts-grid">
                            <img src="https://images.unsplash.com/photo-1493014603407-7c70e7e1e479?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Pottery Making" class="bts-img-1">
                            <img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Painting Process" class="bts-img-2">
                        </div>
                    </div>
                </section>
            </div>
        `;
    },

    shop: () => {
        return `
            <div class="page-container shop-page">
                <section class="shop-header">
                    <div class="container text-center">
                        <h1 class="h1-large">The Marketplace</h1>
                        <p class="text-lead mw-800">Support independent creators by browsing our curated collection of soulful, handcrafted pieces.</p>
                    </div>
                </section>

                <section class="shop-content section">
                    <div class="container full-width">
                        <div class="shop-layout">
                            <aside class="shop-filters">
                                <div class="filter-group">
                                    <h3>Categories</h3>
                                    <ul class="filter-list category-filter">
                                        <li><button class="active" data-filter="all">All Pieces</button></li>
                                        <li><button data-filter="pottery">Pottery</button></li>
                                        <li><button data-filter="paintings">Paintings</button></li>
                                        <li><button data-filter="decor">Home Decor</button></li>
                                    </ul>
                                </div>
                                <div class="filter-group">
                                    <h3>Sort By</h3>
                                    <div class="custom-select">
                                        <select id="sort-select">
                                            <option value="popular">Popularity</option>
                                            <option value="price-low">Price: Low to High</option>
                                            <option value="price-high">Price: High to Low</option>
                                            <option value="newest">Newest</option>
                                            <option value="rating">Highest Rated</option>
                                        </select>
                                    </div>
                                </div>
                            </aside>

                            <div class="shop-products-area">
                                <div class="product-grid" id="shop-grid">
                                    <!-- Populated by JS -->
                                    ${appData.products.filter(p => p.status === 'approved').map(renderProductCard).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        `;
    },

    product: (id) => {
        const product = appData.products.find(p => p.id === id);
        if (!product) return views.home();

        return `
            <div class="page-container product-page">
                <div class="container">
                    <div class="breadcrumb">
                        <a href="#" data-route="home">Home</a> / 
                        <a href="#" data-route="shop">Marketplace</a> / 
                        <span>${product.title}</span>
                    </div>

                    <div class="product-detail-layout">
                        <div class="product-gallery">
                            <div class="main-image">
                                <img src="${product.image}" id="main-product-img" alt="${product.title}">
                            </div>
                            <div class="thumbnail-list">
                                <img src="${product.image}" class="thumbnail active" onclick="document.getElementById('main-product-img').src=this.src" alt="Thumbnail">
                                <img src="${product.hoverImage}" class="thumbnail" onclick="document.getElementById('main-product-img').src=this.src" alt="Thumbnail">
                            </div>
                        </div>

                        <div class="product-info">
                            <div style="display:flex; justify-content:space-between; align-items:start;">
                                <span class="badge-tag">${product.category}</span>
                                <div class="stars">★ ${product.rating}</div>
                            </div>
                            <h1 class="h2-medium">${product.title}</h1>
                            
                            <div class="seller-profile-card" style="margin: 15px 0 30px; padding: 15px; background: transparent; border: 1px solid rgba(47,33,25,0.1);">
                                <div>
                                    <p style="font-size:0.8rem; color: var(--color-brown-light);">Sold by</p>
                                    <h4 style="font-family:var(--font-heading);">${product.artist}</h4>
                                </div>
                                <a href="#" data-route="artist" onclick="window.currentArtistId='${product.artistId}'" class="btn-outline" style="padding: 5px 15px; font-size:0.8rem; margin-left:auto;"><span>View Profile</span></a>
                            </div>
                            
                            <div class="price-wrap" style="margin-bottom: 20px;">
                                <span class="price-large">$${product.price.toFixed(2)}</span>
                            </div>

                            <div class="product-story">
                                <h3>The Story</h3>
                                <p>${product.description}</p>
                            </div>

                            <div class="product-actions">
                                <button class="btn-primary add-to-cart-btn large" data-id="${product.id}"><span>Add to Collection</span></button>
                                <button class="icon-btn wishlist-btn-item" data-id="${product.id}" aria-label="Add to wishlist">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                                </button>
                            </div>

                            <div class="shipping-info">
                                <div class="info-item">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
                                    <span>Directly shipped by the artist</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- REVIEWS AND RATINGS -->
                    <div class="reviews-section">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 30px;">
                            <h2 class="h2-medium">Collector Reviews</h2>
                            <button class="btn-outline" onclick="document.getElementById('review-form-box').classList.toggle('active')"><span>Write a Review</span></button>
                        </div>
                        
                        <!-- Review Form (Hidden initially) -->
                        <div id="review-form-box" class="auth-form" style="background:var(--color-cream); padding:30px; border-radius:12px; margin-bottom:30px; border: 1px solid var(--color-bezier);">
                            <h4>Leave your feedback</h4>
                            <form onsubmit="submitReview(event, '${product.id}')">
                                <div class="form-group" style="margin-top:20px;">
                                    <label>Rating (1-5)</label>
                                    <input type="number" id="review-rating" min="1" max="5" value="5" required>
                                </div>
                                <div class="form-group">
                                    <label>Review</label>
                                    <textarea id="review-text" rows="3" required placeholder="Tell us about the craftsmanship..."></textarea>
                                </div>
                                <button type="submit" class="btn-primary"><span>Submit Review</span></button>
                            </form>
                        </div>

                        <div class="review-list">
                            ${product.reviews.length === 0 ? '<p>No reviews yet. Be the first to share your thoughts!</p>' : product.reviews.map(r => `
                                <div class="review-card">
                                    <div class="review-header">
                                        <h4 style="font-family:var(--font-body);">${r.user}</h4>
                                        <div class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
                                    </div>
                                    <p style="font-size:0.9rem; color:var(--color-brown-light); margin-bottom:10px;">${r.date}</p>
                                    <p>${r.text}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    artists: () => {
        // List all artists
        return `
            <div class="page-container artists-page">
                <section class="artists-header text-center section">
                    <div class="container">
                        <h1 class="h1-large">The Community</h1>
                        <p class="text-lead mw-800">Meet the independent makers and visionaries trading on CraftAura.</p>
                        <br>
                        <a href="#" data-route="upload" class="btn-primary guest-only" onclick="toggleAuthModal()"><span>Become an Artist</span></a>
                        <a href="#" data-route="upload" class="btn-primary seller-only"><span>Upload Your Art</span></a>
                    </div>
                </section>

                <section class="artists-list section pt-0">
                    <div class="container">
                        ${appData.artists.map((artist, index) => `
                            <div class="artist-profile ${index % 2 !== 0 ? 'reverse' : ''}">
                                <div class="artist-img">
                                    <img src="${artist.image}" alt="${artist.name}">
                                </div>
                                <div class="artist-details">
                                    <div style="display:flex; justify-content:space-between; align-items:start;">
                                        <h2 class="h2-medium">${artist.name}</h2>
                                        <button class="btn-follow ${artist.isUserFollowing ? 'following':''}" onclick="toggleFollow('${artist.id}')">${artist.isUserFollowing ? 'Following' : 'Follow'}</button>
                                    </div>
                                    <h4 class="specialty">${artist.specialty}</h4>
                                    <p>${artist.bio}</p>
                                    <p style="font-size:0.9rem; font-weight:600; margin-bottom: 20px;">${artist.followers} Followers</p>
                                    <a href="#" data-route="artist" onclick="window.currentArtistId='${artist.id}'" class="btn-outline"><span>View Gallery Profile</span></a>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            </div>
        `;
    },

    artist: (nullId) => {
        // Single Artist Profile Page
        const id = window.currentArtistId; 
        const artist = appData.artists.find(a => a.id === id);
        if (!artist) return views.artists();
        
        const artistProducts = appData.products.filter(p => p.artistId === id && p.status === 'approved');

        return `
            <div class="page-container artist-single-page">
                <section class="section" style="padding-bottom:0;">
                    <div class="container">
                        <div class="seller-profile-card" style="background:transparent; display:block; text-align:center;">
                            <img src="${artist.image}" alt="${artist.name}" style="width:150px; height:150px; margin: 0 auto 20px;">
                            <h1 class="h2-medium">${artist.name}</h1>
                            <h4 class="specialty" style="margin-bottom:15px;">${artist.specialty}</h4>
                            <p class="mw-800" style="margin: 0 auto 30px;">${artist.bio}</p>
                            
                            <div style="display:flex; justify-content:center; gap:20px; align-items:center;">
                                <span style="font-weight:600;">${artist.followers} Followers</span>
                                <button class="btn-follow ${artist.isUserFollowing ? 'following':''}" onclick="toggleFollow('${artist.id}')">${artist.isUserFollowing ? 'Following' : 'Follow'}</button>
                            </div>
                        </div>
                    </div>
                </section>
                
                <section class="section">
                    <div class="container">
                        <div class="section-header">
                            <h3 class="h3-small">Gallery</h3>
                            <span>${artistProducts.length} Artworks</span>
                        </div>
                        <div class="product-grid">
                            ${artistProducts.length > 0 ? artistProducts.map(renderProductCard).join('') : '<p>This artist has no public listings yet.</p>'}
                        </div>
                    </div>
                </section>
            </div>
        `;
    },
    
    upload: () => {
        return `
            <div class="page-container upload-page">
                <section class="section">
                    <div class="container">
                        <div class="upload-form-wrapper">
                            <h1 class="h2-medium text-center" style="margin-bottom:10px;">Sell Your Art</h1>
                            <p class="text-center" style="color:var(--color-brown-light); margin-bottom:40px;">List your handcrafted creations to our global community.</p>
                            
                            <form onsubmit="uploadProduct(event)">
                                <div class="upload-area">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                    <h4 style="margin:15px 0 5px;">Drag & Drop Images</h4>
                                    <p style="font-size:0.9rem; color:var(--color-brown-light);">Up to 4 high-resolution photos</p>
                                </div>
                                
                                <div class="form-group">
                                    <label>Artwork Title</label>
                                    <input type="text" id="up-title" required placeholder="e.g. Cobalt Blue Glazed Mug">
                                </div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                                    <div class="form-group">
                                        <label>Category</label>
                                        <select id="up-cat" required>
                                            <option value="pottery">Pottery</option>
                                            <option value="paintings">Painting</option>
                                            <option value="decor">Home Decor</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Price ($)</label>
                                        <input type="number" id="up-price" required min="1" step="0.01" placeholder="45.00">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Story / Description</label>
                                    <textarea id="up-desc" rows="5" required placeholder="Describe your process, materials, and inspiration..."></textarea>
                                </div>
                                <div class="form-group">
                                    <label>Shipping Location (Optional)</label>
                                    <input type="text" id="up-loc" placeholder="City, Country">
                                </div>
                                
                                <button type="submit" class="btn-primary w-100 large"><span>Submit Application</span></button>
                                <p style="text-align:center; font-size:0.8rem; margin-top:15px; color:var(--color-brown-light);">All submissions run through a quick approval process to ensure quality.</p>
                            </form>
                        </div>
                    </div>
                </section>
            </div>
        `;
    },
    
    dashboard: () => {
        if (!currentUser || currentUser.role !== 'artist') return views.home();
        
        const myProducts = appData.products.filter(p => p.artistId === currentUser.artistId);
        
        return `
            <div class="page-container dashboard-page">
                <section class="section">
                    <div class="container full-width">
                        <div class="dashboard-layout">
                            <div class="dash-sidebar">
                                <h3 style="font-family:var(--font-body); margin-bottom:30px;">Studio Dashboard</h3>
                                <div class="dash-nav">
                                    <button class="active">My Listings</button>
                                    <button>Orders</button>
                                    <button>Analytics</button>
                                    <button>Profile Settings</button>
                                </div>
                            </div>
                            <div class="dash-content">
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:30px;">
                                    <h2 class="h2-medium">My Listings</h2>
                                    <a href="#" data-route="upload" class="btn-primary"><span>Add New Piece</span></a>
                                </div>
                                
                                <div style="background:var(--color-cream); border-radius:12px; overflow:hidden; border: 1px solid rgba(47,33,25,0.1);">
                                    <table class="table-custom">
                                        <thead>
                                            <tr>
                                                <th>Artwork</th>
                                                <th>Price</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${myProducts.length === 0 ? '<tr><td colspan="4">No artworks listed yet.</td></tr>' : myProducts.map(p => `
                                                <tr>
                                                    <td>
                                                        <div style="display:flex; align-items:center; gap:15px;">
                                                            <img src="${p.image}" style="width:50px; height:50px; object-fit:cover; border-radius:5px;">
                                                            <div>
                                                                <p style="font-weight:600; margin-bottom:0;">${p.title}</p>
                                                                <small style="color:var(--color-brown-light); text-transform:capitalize;">${p.category}</small>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>$${p.price.toFixed(2)}</td>
                                                    <td><span class="status-badge ${p.status}">${p.status}</span></td>
                                                    <td>
                                                        <button style="color:var(--color-brown-light); margin-right:15px;">Edit</button>
                                                        <button style="color:red;" onclick="deleteProduct('${p.id}')">Delete</button>
                                                    </td>
                                                </tr>
                                            `).join('')}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        `;
    },

    contact: () => {
        // ... Original connect page code ...
        return `
            <div class="page-container contact-page">
                <section class="section">
                    <div class="container">
                        <div class="contact-layout">
                            <div class="contact-info">
                                <h1 class="h1-large">Let's Connect</h1>
                                <p class="text-lead">Have a question about a piece, or interested in a custom commission? We would love to hear from you.</p>
                                
                                <div class="info-blocks">
                                    <div class="info-block">
                                        <h4>Studio Focus</h4>
                                        <p>124 Artisan Ave, Creative District<br>Florence, Italy</p>
                                    </div>
                                    <div class="info-block">
                                        <h4>General Inquiries</h4>
                                        <p>hello@craftaura.com<br>+39 055 123 4567</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="contact-form-wrapper">
                                <form class="contact-form" onsubmit="event.preventDefault(); alert('Thank you for your message. We will get back to you shortly.');">
                                    <div class="form-group">
                                        <label for="name">Name</label>
                                        <input type="text" id="name" required placeholder="Jane Doe">
                                    </div>
                                    <div class="form-group">
                                        <label for="email">Email</label>
                                        <input type="email" id="email" required placeholder="jane@example.com">
                                    </div>
                                    <div class="form-group">
                                        <label for="subject">Subject</label>
                                        <select id="subject">
                                            <option>General Inquiry</option>
                                            <option>Custom Commission</option>
                                            <option>Order Status</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label for="message">Message</label>
                                        <textarea id="message" rows="5" required placeholder="How can we help you?"></textarea>
                                    </div>
                                    <button type="submit" class="btn-primary w-100"><span>Send Message</span></button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }
};

// Helper function to render product cards
function renderProductCard(product) {
    return `
        <div class="product-card">
            <div class="card-image-box" onclick="navigateTo('product', '${product.id}')">
                <img src="${product.image}" class="img-primary" alt="${product.title}">
                <img src="${product.hoverImage}" class="img-hover" alt="${product.title} alternative view">
                <button class="wishlist-btn-float" data-id="${product.id}" onclick="event.stopPropagation(); toggleWishlist('${product.id}')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
                <button class="quick-add-btn" data-id="${product.id}" onclick="event.stopPropagation(); addToCart('${product.id}')">Add to Cart</button>
            </div>
            <div class="card-details">
                <p class="category">${product.category}</p>
                <div class="title-price">
                    <h3 onclick="navigateTo('product', '${product.id}')">${product.title}</h3>
                    <span class="price">$${product.price.toFixed(2)}</span>
                </div>
                <p class="artist">By <a href="#" data-route="artist" onclick="event.stopPropagation(); window.currentArtistId='${product.artistId}'">${product.artist}</a></p>
                <div class="stars" style="font-size: 0.8rem;">★ ${product.rating}</div>
            </div>
        </div>
    `;
}

// Router Logic
function navigateTo(route, id = null) {
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update active nav links
    document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('data-route') === route) {
            link.classList.add('active');
        }
    });

    // Close mobile menu if open
    document.querySelector('.mobile-menu').classList.remove('active');
    document.querySelector('.mobile-menu-overlay').classList.remove('active');

    // Make sure auth modal is strictly tied when accessing auth guarded routes
    if (route === 'dashboard' || route === 'upload') {
        if (!currentUser) {
            toggleAuthModal();
            return;
        }
    }

    // Render content
    const contentDiv = document.getElementById('app-content');
    if (views[route]) {
        contentDiv.innerHTML = views[route](id);
        
        // Setup specialized event listeners after render
        if (route === 'shop') setupShopFilters();
        setupInteractionListeners();
    } else {
        contentDiv.innerHTML = views.home();
        setupInteractionListeners();
    }
}

// Global scope functions for inline handlers
window.navigateTo = navigateTo;
