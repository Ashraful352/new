// Admin Dashboard System
class AdminDashboard {
    constructor() {
        this.products = [];
        this.orders = [];
        this.customers = [];
        this.currentAdmin = null;
        this.salesChart = null;
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.loadData();
        this.bindEvents();
        this.renderDashboard();
    }

    checkAuthentication() {
        const session = localStorage.getItem('adminSession');
        const currentAdmin = sessionStorage.getItem('currentAdmin');
        
        if (!session || !currentAdmin) {
            window.location.href = 'admin.html';
            return;
        }

        // Parse session data
        const sessionData = JSON.parse(session);
        this.currentAdmin = JSON.parse(currentAdmin);

        // Check if session is still valid (24 hours)
        if (Date.now() - sessionData.timestamp > 24 * 60 * 60 * 1000) {
            this.logout();
            return;
        }
        
        // Update admin name in sidebar
        const adminNameElement = document.getElementById('adminName');
        if (adminNameElement) {
            adminNameElement.textContent = this.currentAdmin.name;
        }
    }

    loadData() {
        // Load products
        const savedProducts = localStorage.getItem('shopEasyProducts');
        if (savedProducts) {
            this.products = JSON.parse(savedProducts);
        }

        // Load orders
        const savedOrders = localStorage.getItem('shopEasyOrders');
        if (savedOrders) {
            this.orders = JSON.parse(savedOrders);
        }

        // Load customers (extract from orders)
        this.extractCustomers();
    }

    extractCustomers() {
        const customersMap = new Map();
        
        this.orders.forEach(order => {
            if (order.customer && order.email) {
                if (!customersMap.has(order.email)) {
                    customersMap.set(order.email, {
                        name: order.customer,
                        email: order.email,
                        totalOrders: 0,
                        totalSpent: 0,
                        lastOrder: order.date
                    });
                }
                
                const customer = customersMap.get(order.email);
                customer.totalOrders += 1;
                customer.totalSpent += order.total;
                if (new Date(order.date) > new Date(customer.lastOrder)) {
                    customer.lastOrder = order.date;
                }
            }
        });
        
        this.customers = Array.from(customersMap.values());
    }

    bindEvents() {
        // Logout button
        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // Refresh button
        document.getElementById('refreshBtn')?.addEventListener('click', () => {
            this.loadData();
            this.renderDashboard();
            this.showNotification('Data refreshed successfully!', 'success');
        });

        // Sidebar menu
        document.querySelectorAll('.sidebar-menu a').forEach(link => {
            link.addEventListener('click', (e) => {
                if (!link.getAttribute('href') || link.getAttribute('href') === '#') {
                    return;
                }
                
                e.preventDefault();
                const target = link.getAttribute('href').substring(1);
                this.switchSection(target);
                
                // Update active state
                document.querySelectorAll('.sidebar-menu li').forEach(li => {
                    li.classList.remove('active');
                });
                link.parentElement.classList.add('active');
            });
        });

        // Add product button
        document.getElementById('addProductBtn')?.addEventListener('click', () => {
            this.showProductForm();
        });

        // Close modal
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                this.hideProductForm();
            });
        });

        // Product form submission
        document.getElementById('productForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProduct();
        });

        // Order filter
        document.getElementById('orderFilter')?.addEventListener('change', () => {
            this.renderOrders();
        });

        // Modal background click
        document.getElementById('productModal')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideProductForm();
            }
        });
    }

    switchSection(section) {
        // Hide all sections
        document.querySelectorAll('.admin-content > div').forEach(div => {
            div.style.display = 'none';
        });

        // Show selected section
        const sectionElement = document.getElementById(`${section}Content`);
        if (sectionElement) {
            sectionElement.style.display = 'block';
            document.getElementById('pageTitle').textContent = 
                section.charAt(0).toUpperCase() + section.slice(1);
            
            // Render section-specific content
            switch(section) {
                case 'dashboard':
                    this.renderDashboard();
                    break;
                case 'products':
                    this.renderProducts();
                    break;
                case 'orders':
                    this.renderOrders();
                    break;
                case 'customers':
                    this.renderCustomers();
                    break;
            }
        }
    }

    renderDashboard() {
        this.updateStats();
        this.renderSalesChart();
        this.renderTopProducts();
        this.renderRecentOrders();
    }

    updateStats() {
        // Calculate stats
        const totalSales = this.orders.reduce((sum, order) => sum + order.total, 0);
        const totalOrders = this.orders.length;
        const totalProducts = this.products.length;
        const totalCustomers = this.customers.length;

        // Update DOM
        document.getElementById('totalSales').textContent = `$${totalSales.toFixed(2)}`;
        document.getElementById('totalOrders').textContent = totalOrders;
        document.getElementById('totalProducts').textContent = totalProducts;
        document.getElementById('totalCustomers').textContent = totalCustomers;

        // Calculate changes (simplified - in real app, compare with previous period)
        document.getElementById('salesChange').textContent = '+12.5%';
        document.getElementById('ordersChange').textContent = '+8.3%';
        document.getElementById('productsChange').textContent = `+${totalProducts}`;
        document.getElementById('customersChange').textContent = `+${totalCustomers}`;
    }

    renderSalesChart() {
        const ctx = document.getElementById('salesChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.salesChart) {
            this.salesChart.destroy();
        }

        // Generate sample data (last 7 days)
        const labels = [];
        const data = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            labels.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
            
            // Calculate sales for this day
            const dayStart = new Date(date);
            dayStart.setHours(0, 0, 0, 0);
            const dayEnd = new Date(date);
            dayEnd.setHours(23, 59, 59, 999);
            
            const daySales = this.orders
                .filter(order => {
                    const orderDate = new Date(order.date);
                    return orderDate >= dayStart && orderDate <= dayEnd;
                })
                .reduce((sum, order) => sum + order.total, 0);
            
            data.push(daySales);
        }

        this.salesChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Sales ($)',
                    data: data,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            drawBorder: false
                        },
                        ticks: {
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    renderTopProducts() {
        const tableBody = document.querySelector('#topProductsTable tbody');
        if (!tableBody) return;

        // Calculate product sales
        const productSales = {};
        this.orders.forEach(order => {
            order.items.forEach(item => {
                if (!productSales[item.id]) {
                    productSales[item.id] = {
                        name: item.name,
                        quantity: 0,
                        revenue: 0
                    };
                }
                productSales[item.id].quantity += item.quantity;
                productSales[item.id].revenue += item.price * item.quantity;
            });
        });

        // Convert to array and sort by revenue
        const topProducts = Object.values(productSales)
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 5);

        // Render table
        tableBody.innerHTML = '';
        topProducts.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.name}</td>
                <td>${product.quantity}</td>
                <td>$${product.revenue.toFixed(2)}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    renderRecentOrders() {
        const tableBody = document.querySelector('#recentOrdersTable tbody');
        if (!tableBody) return;

        // Get recent orders (last 10)
        const recentOrders = [...this.orders]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 10);

        // Render table
        tableBody.innerHTML = '';
        recentOrders.forEach(order => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>#${order.id}</td>
                <td>${order.customer}</td>
                <td>${new Date(order.date).toLocaleDateString()}</td>
                <td>$${order.total.toFixed(2)}</td>
                <td><span class="status-badge status-${order.status}">${order.status}</span></td>
                <td>
                    <button class="btn btn-sm" onclick="adminDashboard.viewOrder(${order.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    renderProducts() {
        const tableBody = document.querySelector('#productsTable tbody');
        if (!tableBody) return;

        tableBody.innerHTML = '';
        this.products.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.id}</td>
                <td>
                    <img src="${product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&q=80'}" 
                         alt="${product.name}" 
                         style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                </td>
                <td>${product.name}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${product.stock || 0}</td>
                <td>
                    <span class="status-badge status-${product.status || 'active'}">
                        ${product.status || 'active'}
                    </span>
                </td>
                <td>
                    <button class="btn btn-sm" onclick="adminDashboard.editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm" onclick="adminDashboard.deleteProduct(${product.id})" 
                            style="background: #e74c3c; color: white;">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    renderOrders() {
        const tableBody = document.querySelector('#ordersTable tbody');
        const filter = document.getElementById('orderFilter')?.value || 'all';
        
        if (!tableBody) return;

        // Filter orders
        let filteredOrders = this.orders;
        if (filter !== 'all') {
            filteredOrders = this.orders.filter(order => order.status === filter);
        }

        // Sort by date (newest first)
        filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date));

        tableBody.innerHTML = '';
        filteredOrders.forEach(order => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>#${order.id}</td>
                <td>${order.customer}</td>
                <td>${new Date(order.date).toLocaleDateString()}</td>
                <td>${order.items.length} items</td>
                <td>$${order.total.toFixed(2)}</td>
                <td>
                    <select class="status-select" data-order-id="${order.id}" 
                            onchange="adminDashboard.updateOrderStatus(${order.id}, this.value)">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
                <td>
                    <button class="btn btn-sm" onclick="adminDashboard.viewOrderDetails(${order.id})">
                        <i class="fas fa-eye"></i> View
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    renderCustomers() {
        // Similar to other render methods
        console.log('Rendering customers...');
    }

    showProductForm(product = null) {
        const modal = document.getElementById('productModal');
        const form = document.getElementById('productForm');
        
        if (!modal || !form) return;

        if (product) {
            // Edit mode
            document.getElementById('productId').value = product.id;
            document.getElementById('productName').value = product.name;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productCategory').value = product.category || 'electronics';
            document.getElementById('productStock').value = product.stock || 0;
            document.getElementById('productDescription').value = product.description || '';
            document.getElementById('productImage').value = product.image || '';
            document.getElementById('productStatus').value = product.status || 'active';
        } else {
            // Add mode
            form.reset();
            document.getElementById('productId').value = '';
            document.getElementById('productStatus').value = 'active';
            document.getElementById('productStock').value = 10;
        }

        modal.style.display = 'flex';
    }

    hideProductForm() {
        const modal = document.getElementById('productModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    saveProduct() {
        const id = document.getElementById('productId').value;
        const name = document.getElementById('productName').value;
        const price = parseFloat(document.getElementById('productPrice').value);
        const category = document.getElementById('productCategory').value;
        const stock = parseInt(document.getElementById('productStock').value);
        const description = document.getElementById('productDescription').value;
        const image = document.getElementById('productImage').value;
        const status = document.getElementById('productStatus').value;

        if (!name || isNaN(price) || price <= 0 || isNaN(stock) || stock < 0) {
            this.showNotification('Please fill in all required fields correctly!', 'error');
            return;
        }

        if (id) {
            // Update existing product
            const index = this.products.findIndex(p => p.id == id);
            if (index !== -1) {
                this.products[index] = {
                    ...this.products[index],
                    name,
                    price,
                    category,
                    stock,
                    description,
                    image,
                    status,
                    updatedAt: new Date().toISOString()
                };
            }
        } else {
            // Add new product
            const newProduct = {
                id: Date.now(),
                name,
                price,
                category,
                stock,
                description,
                image,
                status,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            this.products.push(newProduct);
        }

        // Save to localStorage
        localStorage.setItem('shopEasyProducts', JSON.stringify(this.products));
        
        // Update UI
        this.renderProducts();
        this.hideProductForm();
        this.showNotification('Product saved successfully!', 'success');
    }

    editProduct(productId) {
        const product = this.products.find(p => p.id == productId);
        if (product) {
            this.showProductForm(product);
        }
    }

    deleteProduct(productId) {
        if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            this.products = this.products.filter(p => p.id != productId);
            localStorage.setItem('shopEasyProducts', JSON.stringify(this.products));
            this.renderProducts();
            this.showNotification('Product deleted successfully!', 'success');
        }
    }

    updateOrderStatus(orderId, newStatus) {
        const order = this.orders.find(o => o.id == orderId);
        if (order) {
            order.status = newStatus;
            localStorage.setItem('shopEasyOrders', JSON.stringify(this.orders));
            this.showNotification(`Order #${orderId} status updated to ${newStatus}`, 'success');
        }
    }

    viewOrderDetails(orderId) {
        const order = this.orders.find(o => o.id == orderId);
        if (order) {
            let itemsHTML = '<ul>';
            order.items.forEach(item => {
                itemsHTML += `<li>${item.name} (x${item.quantity}) - $${item.price.toFixed(2)} each</li>`;
            });
            itemsHTML += '</ul>';
            
            alert(`Order Details:\n
Order ID: #${order.id}\n
Customer: ${order.customer}\n
Email: ${order.email}\n
Date: ${new Date(order.date).toLocaleString()}\n
Status: ${order.status}\n
Total: $${order.total.toFixed(2)}\n
Items:\n${itemsHTML}`);
        }
    }

    logout() {
        // Clear session data
        localStorage.removeItem('adminSession');
        sessionStorage.removeItem('currentAdmin');
        
        // Redirect to login page
        window.location.href = 'admin.html';
    }

    showNotification(message, type = 'success') {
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

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    window.adminDashboard = new AdminDashboard();
});