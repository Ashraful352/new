// Customer-facing E-commerce Application with Product Details
class CustomerApp {
    constructor() {
        this.products = [];
        this.cart = [];
        this.selectedProduct = null;
        this.currentQuantity = 1;
        this.init();
    }

    init() {
        this.loadData();
        this.bindEvents();
        this.renderProducts();
        this.updateCartCount();
    }

    loadData() {
        // Load products from localStorage
        const savedProducts = localStorage.getItem('shopEasyProducts');
        if (savedProducts) {
            this.products = JSON.parse(savedProducts);
        } else {
            // Load default products if none exist
            this.loadDefaultProducts();
        }
        
        // Load cart from localStorage
        const savedCart = localStorage.getItem('shopEasyCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    loadDefaultProducts() {
        this.products = [
            {
                id: 1,
                name: "Premium Wireless Headphones",
                price: 199.99,
                category: "Electronics",
                stock: 25,
                description: "Experience superior sound quality with our premium wireless headphones. Features active noise cancellation, 30-hour battery life, and premium leather ear cushions for maximum comfort during extended use.",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                specs: {
                    "Battery Life": "30 hours",
                    "Noise Cancellation": "Active",
                    "Connectivity": "Bluetooth 5.0",
                    "Weight": "265g",
                    "Warranty": "2 years"
                },
                images: [
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1585298723680-1b1e7b2b8b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                ],
                reviews: [
                    {
                        name: "Alex Johnson",
                        rating: 5,
                        date: "2024-01-15",
                        text: "Best headphones I've ever owned! The noise cancellation is incredible."
                    },
                    {
                        name: "Sarah Miller",
                        rating: 4,
                        date: "2024-01-10",
                        text: "Great sound quality and very comfortable. Battery lasts forever!"
                    }
                ]
            },
            {
                id: 2,
                name: "Smart Watch Pro",
                price: 299.99,
                category: "Electronics",
                stock: 15,
                description: "Stay connected and track your fitness with our feature-rich smartwatch. Includes heart rate monitoring, GPS, sleep tracking, and smartphone notifications.",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                specs: {
                    "Display": "1.4\" AMOLED",
                    "Battery Life": "7 days",
                    "Water Resistance": "5 ATM",
                    "GPS": "Built-in",
                    "Compatibility": "iOS & Android"
                },
                images: [
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1434493650001-5d43a6fea0a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                ],
                reviews: [
                    {
                        name: "Mike Chen",
                        rating: 5,
                        date: "2024-01-18",
                        text: "Perfect for tracking my workouts and daily activities."
                    }
                ]
            },
            {
                id: 3,
                name: "Wireless Ergonomic Mouse",
                price: 49.99,
                category: "Electronics",
                stock: 50,
                description: "Designed for comfort and productivity. This ergonomic mouse features customizable buttons, precision tracking, and 12-month battery life.",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                specs: {
                    "DPI": "16000",
                    "Battery": "12 months",
                    "Connectivity": "2.4GHz USB",
                    "Buttons": "6 programmable",
                    "Weight": "110g"
                },
                images: [
                    "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                ]
            },
            {
                id: 4,
                name: "Mechanical Keyboard RGB",
                price: 89.99,
                category: "Electronics",
                stock: 30,
                description: "RGB mechanical keyboard with blue switches for tactile feedback. Perfect for gaming and typing with customizable lighting effects.",
                image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                specs: {
                    "Switches": "Cherry MX Blue",
                    "Backlight": "RGB",
                    "Keycaps": "Double-shot PBT",
                    "Connectivity": "USB-C",
                    "Weight": "1.2kg"
                },
                images: [
                    "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                ]
            }
        ];
        localStorage.setItem('shopEasyProducts', JSON.stringify(this.products));
    }

    saveCart() {
        localStorage.setItem('shopEasyCart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    bindEvents() {
        // Cart icon click
        document.querySelector('.cart-icon').addEventListener('click', () => {
            this.showCart();
        });

        // Close cart
        document.querySelector('.close-cart')?.addEventListener('click', () => {
            this.hideCart();
        });

        // Close cart when clicking outside
        document.getElementById('cartModal')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('cart-modal')) {
                this.hideCart();
            }
        });

        // Close product modal
        document.querySelector('.close-product-modal')?.addEventListener('click', () => {
            this.hideProductDetails();
        });

        // Close product modal when clicking outside
        document.getElementById('productModal')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('product-modal')) {
                this.hideProductDetails();
            }
        });

        // Checkout button
        document.querySelector('.checkout-btn')?.addEventListener('click', () => {
            this.checkout();
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                if (this.getAttribute('href') !== '#') {
                    e.preventDefault();
                    const targetElement = document.querySelector(this.getAttribute('href'));
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });
    }

    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        productsGrid.innerHTML = '';

        if (this.products.length === 0) {
            productsGrid.innerHTML = '<p class="no-products">No products available at the moment.</p>';
            return;
        }

        this.products.filter(product => product.status !== 'inactive').forEach(product => {
            const productCard = this.createProductCard(product);
            productsGrid.appendChild(productCard);
        });
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'}" 
                     alt="${product.name}" 
                     class="product-image">
                ${product.stock <= 5 && product.stock > 0 ? 
                    '<span class="stock-badge low-stock">Low Stock</span>' : 
                    product.stock === 0 ? 
                    '<span class="stock-badge out-of-stock">Out of Stock</span>' : 
                    ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${this.truncateDescription(product.description || 'No description available.')}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-stock">
                    ${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}" 
                            ${product.stock === 0 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;

        // Add click event to show product details
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking the add to cart button
            if (!e.target.closest('.add-to-cart')) {
                this.showProductDetails(product);
            }
        });

        const addToCartBtn = card.querySelector('.add-to-cart');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent triggering card click
                this.addToCart(product);
            });
        }

        return card;
    }

    truncateDescription(description, maxLength = 80) {
        if (description.length <= maxLength) return description;
        return description.substring(0, maxLength) + '...';
    }

    showProductDetails(product) {
        this.selectedProduct = product;
        this.currentQuantity = 1;
        
        const modalBody = document.getElementById('productModalBody');
        if (!modalBody) return;

        // Get related products (products from same category, excluding current)
        const relatedProducts = this.products
            .filter(p => p.id !== product.id && p.category === product.category)
            .slice(0, 4);

        modalBody.innerHTML = `
            <div class="product-image-gallery">
                <div class="main-product-image">
                    <img src="${product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}" 
                         alt="${product.name}" 
                         id="mainProductImage">
                </div>
                ${product.images && product.images.length > 1 ? `
                <div class="image-thumbnails">
                    ${product.images.map((img, index) => `
                        <div class="thumbnail ${index === 0 ? 'active' : ''}" data-image="${img}">
                            <img src="${img}" alt="${product.name} view ${index + 1}">
                        </div>
                    `).join('')}
                </div>
                ` : ''}
            </div>
            
            <div class="product-details">
                <h2>${product.name}</h2>
                ${product.category ? `<span class="product-category">${product.category}</span>` : ''}
                
                <div class="product-price-large">
                    $${product.price.toFixed(2)}
                </div>
                
                <div class="product-description-full">
                    ${product.description || 'No description available.'}
                </div>
                
                ${product.specs ? `
                <div class="product-specs">
                    <h4>Specifications</h4>
                    <ul class="specs-list">
                        ${Object.entries(product.specs).map(([key, value]) => `
                            <li>
                                <span class="spec-label">${key}:</span>
                                <span class="spec-value">${value}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                ` : ''}
                
                <div class="product-stock-info ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock'}">
                    ${product.stock > 10 ? 
                        `<i class="fas fa-check-circle"></i> In Stock - ${product.stock} available` : 
                        product.stock > 0 ? 
                        `<i class="fas fa-exclamation-triangle"></i> Low Stock - Only ${product.stock} left` : 
                        `<i class="fas fa-times-circle"></i> Out of Stock`}
                </div>
                
                <div class="product-actions-modal">
                    ${product.stock > 0 ? `
                    <div class="quantity-selector">
                        <button class="quantity-btn-modal decrease-quantity">-</button>
                        <span class="quantity-display">${this.currentQuantity}</span>
                        <button class="quantity-btn-modal increase-quantity">+</button>
                    </div>
                    ` : ''}
                    
                    <button class="btn-add-to-cart-large" 
                            data-id="${product.id}" 
                            ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i> 
                        ${product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
                
                <div class="product-meta">
                    <span>Product ID: ${product.id}</span>
                    <span>SKU: PROD-${product.id.toString().padStart(4, '0')}</span>
                </div>
            </div>
            
            ${product.reviews && product.reviews.length > 0 ? `
            <div class="product-reviews">
                <h3>Customer Reviews</h3>
                <div class="reviews-list">
                    ${product.reviews.map(review => `
                        <div class="review-item">
                            <div class="review-header">
                                <span class="reviewer-name">${review.name}</span>
                                <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
                            </div>
                            <div class="review-rating">
                                ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                            </div>
                            <p class="review-text">${review.text}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            
            ${relatedProducts.length > 0 ? `
            <div class="related-products">
                <h3>Related Products</h3>
                <div class="related-grid">
                    ${relatedProducts.map(relatedProduct => `
                        <div class="related-product-card" data-id="${relatedProduct.id}">
                            <img src="${relatedProduct.image}" 
                                 alt="${relatedProduct.name}" 
                                 class="related-product-image">
                            <div class="related-product-info">
                                <h4 class="related-product-name">${relatedProduct.name}</h4>
                                <div class="related-product-price">$${relatedProduct.price.toFixed(2)}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
        `;

        // Add event listeners
        // Image thumbnails
        modalBody.querySelectorAll('.thumbnail').forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                const imageUrl = thumbnail.getAttribute('data-image');
                modalBody.querySelector('#mainProductImage').src = imageUrl;
                modalBody.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumbnail.classList.add('active');
            });
        });

        // Quantity buttons
        const decreaseBtn = modalBody.querySelector('.decrease-quantity');
        const increaseBtn = modalBody.querySelector('.increase-quantity');
        const quantityDisplay = modalBody.querySelector('.quantity-display');
        const addToCartLargeBtn = modalBody.querySelector('.btn-add-to-cart-large');

        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', () => {
                if (this.currentQuantity > 1) {
                    this.currentQuantity--;
                    quantityDisplay.textContent = this.currentQuantity;
                }
            });
        }

        if (increaseBtn) {
            increaseBtn.addEventListener('click', () => {
                if (this.currentQuantity < product.stock) {
                    this.currentQuantity++;
                    quantityDisplay.textContent = this.currentQuantity;
                }
            });
        }

        if (addToCartLargeBtn) {
            addToCartLargeBtn.addEventListener('click', () => {
                this.addToCartFromModal();
            });
        }

        // Related product cards
        modalBody.querySelectorAll('.related-product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const productId = parseInt(card.getAttribute('data-id'));
                const relatedProduct = this.products.find(p => p.id === productId);
                if (relatedProduct) {
                    this.showProductDetails(relatedProduct);
                }
            });
        });

        // Show modal
        document.getElementById('productModal').style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    hideProductDetails() {
        document.getElementById('productModal').style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
        this.selectedProduct = null;
        this.currentQuantity = 1;
    }

    addToCartFromModal() {
        if (!this.selectedProduct) return;

        if (this.selectedProduct.stock === 0) {
            this.showNotification('This product is out of stock!', 'error');
            return;
        }

        const existingItem = this.cart.find(item => item.id === this.selectedProduct.id);
        
        if (existingItem) {
            const newTotalQuantity = existingItem.quantity + this.currentQuantity;
            if (newTotalQuantity > this.selectedProduct.stock) {
                this.showNotification(`Only ${this.selectedProduct.stock} items available in stock!`, 'error');
                return;
            }
            existingItem.quantity = newTotalQuantity;
        } else {
            if (this.currentQuantity > this.selectedProduct.stock) {
                this.showNotification(`Only ${this.selectedProduct.stock} items available in stock!`, 'error');
                return;
            }
            this.cart.push({
                ...this.selectedProduct,
                quantity: this.currentQuantity
            });
        }

        this.saveCart();
        this.showNotification(`${this.selectedProduct.name} added to cart!`, 'success');
        this.hideProductDetails();
    }

    addToCart(product) {
        if (product.stock === 0) {
            this.showNotification('This product is out of stock!', 'error');
            return;
        }

        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            if (existingItem.quantity >= product.stock) {
                this.showNotification(`Only ${product.stock} items available in stock!`, 'error');
                return;
            }
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.saveCart();
        this.showNotification(`${product.name} added to cart!`, 'success');
    }

    showCart() {
        const cartModal = document.getElementById('cartModal');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        if (!cartModal || !cartItems) return;

        cartItems.innerHTML = '';
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            cartTotal.textContent = '0.00';
            cartModal.style.display = 'block';
            return;
        }

        let total = 0;

        this.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
                <div class="cart-item-total">
                    $${itemTotal.toFixed(2)}
                </div>
            `;

            cartItem.querySelector('.decrease').addEventListener('click', () => {
                this.updateCartQuantity(item.id, -1);
            });

            cartItem.querySelector('.increase').addEventListener('click', () => {
                this.updateCartQuantity(item.id, 1);
            });

            cartItems.appendChild(cartItem);
        });

        cartTotal.textContent = total.toFixed(2);
        cartModal.style.display = 'block';
    }

    hideCart() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.style.display = 'none';
        }
    }

    updateCartQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        const product = this.products.find(p => p.id === productId);
        
        if (item) {
            const newQuantity = item.quantity + change;
            
            if (newQuantity <= 0) {
                this.cart = this.cart.filter(item => item.id !== productId);
            } else {
                if (product && newQuantity > product.stock) {
                    this.showNotification(`Only ${product.stock} items available in stock!`, 'error');
                    return;
                }
                item.quantity = newQuantity;
            }
            
            this.saveCart();
            this.showCart();
        }
    }

    updateCartCount() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = totalItems;
        }
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('Your cart is empty!', 'error');
            return;
        }

        // Get orders from localStorage
        const savedOrders = localStorage.getItem('shopEasyOrders') || '[]';
        const orders = JSON.parse(savedOrders);

        // Create new order
        const order = {
            id: Date.now(),
            date: new Date().toISOString(),
            items: [...this.cart],
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            customer: 'Guest Customer',
            status: 'pending',
            email: 'guest@example.com'
        };

        // Update product stock
        this.cart.forEach(cartItem => {
            const product = this.products.find(p => p.id === cartItem.id);
            if (product) {
                product.stock -= cartItem.quantity;
                if (product.stock < 0) product.stock = 0;
            }
        });

        // Save updated products
        localStorage.setItem('shopEasyProducts', JSON.stringify(this.products));

        // Add order to orders list
        orders.push(order);
        localStorage.setItem('shopEasyOrders', JSON.stringify(orders));

        // Clear cart
        this.cart = [];
        this.saveCart();

        this.hideCart();
        this.showNotification('Order placed successfully! Thank you for your purchase!', 'success');
        
        // Update product display
        this.renderProducts();
    }

    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10ac84' : '#e74c3c'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 10000;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Add notification animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .stock-badge {
        position: absolute;
        top: 15px;
        right: 15px;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 600;
        color: white;
        z-index: 2;
    }
    
    .stock-badge.low-stock {
        background: #f39c12;
    }
    
    .stock-badge.out-of-stock {
        background: #e74c3c;
    }
    
    .product-image-container {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.customerApp = new CustomerApp();
});