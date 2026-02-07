// E-commerce Application with Admin Dashboard
class EcommerceApp {
    constructor() {
        this.products = [];
        this.cart = [];
        this.orders = [];
        this.init();
    }

    init() {
        this.loadData();
        this.bindEvents();
        this.renderProducts();
        this.updateCartCount();
    }

    // Load data from localStorage
    loadData() {
        // Load products
        const savedProducts = localStorage.getItem('shopEasyProducts');
        if (savedProducts) {
            this.products = JSON.parse(savedProducts);
        } else {
            // Default products
            this.products = [
                {
                    id: 1,
                    name: "Premium Headphones",
                    price: 199.99,
                    description: "High-quality wireless headphones with noise cancellation",
                    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 2,
                    name: "Smart Watch",
                    price: 299.99,
                    description: "Feature-rich smartwatch with health monitoring",
                    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 3,
                    name: "Wireless Mouse",
                    price: 49.99,
                    description: "Ergonomic wireless mouse with long battery life",
                    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                }
            ];
            this.saveProducts();
        }

        // Load cart
        const savedCart = localStorage.getItem('shopEasyCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }

        // Load orders
        const savedOrders = localStorage.getItem('shopEasyOrders');
        if (savedOrders) {
            this.orders = JSON.parse(savedOrders);
        }
    }

    // Save data to localStorage
    saveProducts() {
        localStorage.setItem('shopEasyProducts', JSON.stringify(this.products));
    }

    saveCart() {
        localStorage.setItem('shopEasyCart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    saveOrders() {
        localStorage.setItem('shopEasyOrders', JSON.stringify(this.orders));
        this.updateDashboardStats();
    }

    // Event binding
    bindEvents() {
        // Cart icon click
        document.querySelector('.cart-icon').addEventListener('click', () => {
            this.showCart();
        });

        // Close cart
        document.querySelector('.close-cart').addEventListener('click', () => {
            this.hideCart();
        });

        // Close cart when clicking outside
        document.querySelector('.cart-modal').addEventListener('click', (e) => {
            if (e.target.classList.contains('cart-modal')) {
                this.hideCart();
            }
        });

        // Dashboard link click
        document.querySelector('.dashboard-link').addEventListener('click', (e) => {
            e.preventDefault();
            this.showDashboard();
        });

        // Close dashboard
        document.querySelector('.close-dashboard').addEventListener('click', () => {
            this.hideDashboard();
        });

        // Close dashboard when clicking outside
        document.querySelector('.dashboard-modal').addEventListener('click', (e) => {
            if (e.target.classList.contains('dashboard-modal')) {
                this.hideDashboard();
            }
        });

        // Add product button
        document.querySelector('.add-product-btn').addEventListener('click', () => {
            this.showProductForm();
        });

        // Cancel product form
        document.querySelector('.cancel-btn').addEventListener('click', () => {
            this.hideProductForm();
        });

        // Product form submission
        document.getElementById('productForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProduct();
        });

        // Checkout button
        document.querySelector('.checkout-btn').addEventListener('click', () => {
            this.checkout();
        });
    }

    // Render products
    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        productsGrid.innerHTML = '';

        this.products.forEach(product => {
            const productCard = this.createProductCard(product);
            productsGrid.appendChild(productCard);
        });

        // Update dashboard products
        this.renderDashboardProducts();
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'}" 
                 alt="${product.name}" 
                 class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                    <button class="edit-product" data-id="${product.id}">Edit</button>
                    <button class="delete-product" data-id="${product.id}">Delete</button>
                </div>
            </div>
        `;

        // Add event listeners
        card.querySelector('.add-to-cart').addEventListener('click', () => {
            this.addToCart(product);
        });

        card.querySelector('.edit-product').addEventListener('click', () => {
            this.editProduct(product);
        });

        card.querySelector('.delete-product').addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this product?')) {
                this.deleteProduct(product.id);
            }
        });

        return card;
    }

    // Cart functionality
    addToCart(product) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.saveCart();
        this.showNotification(`${product.name} added to cart!`);
    }

    showCart() {
        const cartModal = document.getElementById('cartModal');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        cartItems.innerHTML = '';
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
                    <span>${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
                <div class="cart-item-total">
                    $${itemTotal.toFixed(2)}
                </div>
            `;

            // Add event listeners for quantity buttons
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
        document.getElementById('cartModal').style.display = 'none';
    }

    updateCartQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity <= 0) {
                this.cart = this.cart.filter(item => item.id !== productId);
            }
            
            this.saveCart();
            this.showCart();
        }
    }

    updateCartCount() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.querySelector('.cart-count').textContent = totalItems;
    }

    // Dashboard functionality
    showDashboard() {
        const dashboardModal = document.getElementById('dashboardModal');
        dashboardModal.style.display = 'block';
        this.updateDashboardStats();
        this.renderDashboardProducts();
        this.renderOrders();
    }

    hideDashboard() {
        document.getElementById('dashboardModal').style.display = 'none';
        this.hideProductForm();
    }

    updateDashboardStats() {
        const totalSales = this.orders.reduce((sum, order) => sum + order.total, 0);
        document.getElementById('totalSales').textContent = `$${totalSales.toFixed(2)}`;
        document.getElementById('totalOrders').textContent = this.orders.length;
    }

    renderDashboardProducts() {
        const dashboardProducts = document.getElementById('dashboardProducts');
        dashboardProducts.innerHTML = '';

        this.products.forEach(product => {
            const productItem = document.createElement('div');
            productItem.className = 'dashboard-product-item';
            productItem.innerHTML = `
                <div>
                    <strong>${product.name}</strong>
                    <div>$${product.price.toFixed(2)}</div>
                </div>
                <div>
                    <button class="edit-product" data-id="${product.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="delete-product" data-id="${product.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;

            productItem.querySelector('.edit-product').addEventListener('click', () => {
                this.editProduct(product);
            });

            productItem.querySelector('.delete-product').addEventListener('click', () => {
                if (confirm('Are you sure you want to delete this product?')) {
                    this.deleteProduct(product.id);
                }
            });

            dashboardProducts.appendChild(productItem);
        });
    }

    renderOrders() {
        const ordersList = document.getElementById('ordersList');
        ordersList.innerHTML = '';

        if (this.orders.length === 0) {
            ordersList.innerHTML = '<p>No orders yet.</p>';
            return;
        }

        this.orders.slice(-5).reverse().forEach(order => {
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <div><strong>Order #${order.id}</strong></div>
                <div>Date: ${new Date(order.date).toLocaleDateString()}</div>
                <div>Total: $${order.total.toFixed(2)}</div>
                <div>Items: ${order.items.length}</div>
            `;
            ordersList.appendChild(orderItem);
        });
    }

    // Product management
    showProductForm() {
        document.getElementById('productFormCard').style.display = 'block';
        document.getElementById('productForm').reset();
        document.getElementById('productId').value = '';
        document.getElementById('productName').focus();
    }

    hideProductForm() {
        document.getElementById('productFormCard').style.display = 'none';
        document.getElementById('productForm').reset();
        document.getElementById('productId').value = '';
    }

    editProduct(product) {
        this.showProductForm();
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productImage').value = product.image || '';
    }

    saveProduct() {
        const id = document.getElementById('productId').value;
        const name = document.getElementById('productName').value;
        const price = parseFloat(document.getElementById('productPrice').value);
        const description = document.getElementById('productDescription').value;
        const image = document.getElementById('productImage').value;

        if (id) {
            // Update existing product
            const index = this.products.findIndex(p => p.id == id);
            if (index !== -1) {
                this.products[index] = {
                    ...this.products[index],
                    name,
                    price,
                    description,
                    image
                };
            }
        } else {
            // Add new product
            const newProduct = {
                id: Date.now(), // Simple ID generation
                name,
                price,
                description,
                image
            };
            this.products.push(newProduct);
        }

        this.saveProducts();
        this.renderProducts();
        this.hideProductForm();
        this.showNotification('Product saved successfully!');
    }

    deleteProduct(productId) {
        this.products = this.products.filter(p => p.id != productId);
        this.saveProducts();
        this.renderProducts();
        this.showNotification('Product deleted successfully!');
    }

    // Checkout functionality
    checkout() {
        if (this.cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        const order = {
            id: Date.now(),
            date: new Date().toISOString(),
            items: [...this.cart],
            total: total
        };

        this.orders.push(order);
        this.saveOrders();

        this.cart = [];
        this.saveCart();

        this.hideCart();
        this.showNotification('Order placed successfully! Thank you for your purchase!');
    }

    // Utility functions
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1003;
            animation: slideIn 0.3s ease;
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
`;
document.head.appendChild(style);

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.app = new EcommerceApp();
});