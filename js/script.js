// Load gadgets data
async function loadGadgets(category = 'Smart Tech') {
    try {
        const response = await fetch('js/gadgets.json');
        const data = await response.json();
        window.gadgetData = data.gadgets || [];
        const filtered = window.gadgetData.filter(gadget => gadget.category === category);
        displayGadgets(filtered);
    } catch (error) {
        console.error('Error loading gadgets:', error);
        window.gadgetData = [];
    }
}

// Shopping cart state
const cart = [];

function formatPrice(value) {
    return '$' + value.toFixed(2);
}

// Display gadgets
function displayGadgets(gadgets) {
    const container = document.getElementById('gadgetsContainer');
    container.innerHTML = '';
    
    gadgets.forEach(gadget => {
        const card = document.createElement('div');
        card.className = 'gadget-card';
        card.innerHTML = `
            <div class="gadget-image-wrapper">
                <img src="${gadget.image}" alt="${gadget.name}">
            </div>
            <div class="gadget-content">
                <div class="gadget-icon">${gadget.icon}</div>
                <h3>${gadget.name}</h3>
                <p>${gadget.description}</p>
                <p class="price">${gadget.price}</p>
                <p><strong>Features:</strong></p>
                <ul style="margin-left: 1rem; color: #666;">
                    ${gadget.features.map(f => `<li>✓ ${f}</li>`).join('')}
                </ul>
                <div class="gadget-actions">
                    <a class="gadget-link" href="${gadget.link}" target="_blank" rel="noopener">View Gadget</a>
                    <button type="button" class="gadget-button" onclick="addToCart(${gadget.id})">Add to Cart</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function addToCart(id) {
    const product = window.gadgetData.find(item => item.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    renderCart();
}

function updateQuantity(id, delta) {
    const item = cart.find(product => product.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity < 1) {
        removeFromCart(id);
        return;
    }
    renderCart();
}

function removeFromCart(id) {
    const index = cart.findIndex(product => product.id === id);
    if (index !== -1) {
        cart.splice(index, 1);
    }
    renderCart();
}

function clearCart() {
    cart.length = 0;
    renderCart();
}

function renderCart() {
    const itemsContainer = document.getElementById('cartItems');
    const totalDisplay = document.getElementById('cartTotal');
    let total = 0;

    if (!itemsContainer) return;

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty. Add products from the Shop tab to see your total.</p>';
        totalDisplay.textContent = '$0.00';
        return;
    }

    itemsContainer.innerHTML = cart.map(item => {
        const itemTotal = item.priceValue * item.quantity;
        total += itemTotal;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-meta">${item.quantity} × ${formatPrice(item.priceValue)} = ${formatPrice(itemTotal)}</div>
                </div>
                <div class="cart-item-controls">
                    <button type="button" class="cart-item-button" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button type="button" class="cart-item-button" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button type="button" class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    }).join('');

    totalDisplay.textContent = formatPrice(total);
}

function checkoutCart() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add a product before checkout.');
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.quantity * item.priceValue, 0);
    alert(`Thanks for shopping with Fitbuild! Your order total is ${formatPrice(total)}.`);
    clearCart();
}

// Load gyms data
async function loadGyms() {
    try {
        const response = await fetch('js/gyms.json');
        const data = await response.json();
        displayGyms(data.gyms);
    } catch (error) {
        console.error('Error loading gyms:', error);
    }
}

// Display gyms
function displayGyms(gyms) {
    const container = document.getElementById('gymsContainer');
    container.innerHTML = '';
    
    gyms.forEach(gym => {
        const card = document.createElement('div');
        card.className = 'gym-card';
        card.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                <span style="font-size: 2.5rem;">${gym.icon}</span>
                <div>
                    <h3 style="margin: 0;">${gym.name}</h3>
                    <div class="rating">★★★★★ ${gym.rating}</div>
                </div>
            </div>
            <div class="gym-info">
                <span>📍</span>
                <div>${gym.address}</div>
            </div>
            <div class="gym-info">
                <span>⏰</span>
                <div>${gym.hours}</div>
            </div>
            <div class="gym-info">
                <span>📞</span>
                <div>${gym.phone}</div>
            </div>
            <div class="distance">${gym.distance} away</div>
            <p><strong>Amenities:</strong></p>
            <ul style="margin-left: 1rem; color: #666;">
                ${gym.amenities.map(a => `<li>✓ ${a}</li>`).join('')}
            </ul>
        `;
        container.appendChild(card);
    });
}

// Load workouts data
async function loadWorkouts() {
    try {
        const response = await fetch('js/workouts.json');
        return await response.json();
    } catch (error) {
        console.error('Error loading workouts:', error);
        return null;
    }
}

// Calculate workout routine
async function calculateWorkout() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const age = parseInt(document.getElementById('age').value);
    const fitnessLevel = document.getElementById('fitnessLevel').value;
    
    // Validation
    if (!height || !weight || !age) {
        alert('Please fill in all fields!');
        return;
    }
    
    // Calculate BMI
    const heightM = height / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);
    
    // Determine body type
    let bodyType = 'normal';
    if (bmi > 30) {
        bodyType = 'overweight';
    } else if (bmi < 18.5) {
        bodyType = 'underweight';
    }
    
    // Load workout plans
    const workoutData = await loadWorkouts();
    const planKey = `${fitnessLevel}_${bodyType}`;
    const plan = workoutData.workoutPlans[planKey] || workoutData.workoutPlans['beginner_normal'];
    
    // Display result
    displayWorkoutResult(plan, bmi, bodyType, age);
}

// Display workout result
function displayWorkoutResult(plan, bmi, bodyType, age) {
    const resultContainer = document.getElementById('workoutResult');
    const resultTitle = document.getElementById('resultTitle');
    const bmiInfo = document.getElementById('bmiInfo');
    const workoutPlan = document.getElementById('workoutPlan');
    
    // BMI Category
    let bmiCategory = 'Normal';
    let bmiAdvice = '';
    if (bmi < 18.5) {
        bmiCategory = 'Underweight';
        bmiAdvice = 'Focus on building muscle mass and strength. Include adequate protein in your diet.';
    } else if (bmi < 25) {
        bmiCategory = 'Healthy Weight';
        bmiAdvice = 'Great! Maintain your current fitness level or work towards your fitness goals.';
    } else if (bmi < 30) {
        bmiCategory = 'Overweight';
        bmiAdvice = 'Consider incorporating more cardio and maintaining a balanced diet.';
    } else {
        bmiCategory = 'Obese';
        bmiAdvice = 'Start with low-impact exercises and consult with a healthcare professional.';
    }
    
    // Set content
    resultTitle.textContent = plan.title;
    
    bmiInfo.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <strong>Your BMI: ${bmi}</strong> (${bmiCategory})
            <p style="margin-top: 0.5rem; font-size: 0.95rem;">${bmiAdvice}</p>
        </div>
        <div style="padding-top: 1rem; border-top: 2px solid rgba(255,255,255,0.3);">
            <strong>Your Profile:</strong>
            <p>Age: ${age} | Body Type: ${bodyType.charAt(0).toUpperCase() + bodyType.slice(1)} | Fitness Level: ${document.getElementById('fitnessLevel').value.toUpperCase()}</p>
        </div>
    `;
    
    // Build workout plan
    workoutPlan.innerHTML = plan.days.map(day => `
        <div class="workout-day">
            <h4>${day.day} - ${day.focus}</h4>
            <ul>
                ${day.exercises.map(exercise => `<li>${exercise}</li>`).join('')}
            </ul>
        </div>
    `).join('');
    
    resultContainer.style.display = 'block';
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

// Find nearby gyms (simulated)
function findNearbyGyms() {
    alert('📍 Finding gyms near you...\n\nAll nearby gyms are displayed below!');
    loadGyms();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setupGadgetTabs();
    const activeTab = document.querySelector('.gadget-tab.active');
    loadGadgets(activeTab?.dataset.category || 'Smart Tech');
    renderCart();
    loadGyms();
});

function setupGadgetTabs() {
    const tabs = document.querySelectorAll('.gadget-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(button => button.classList.remove('active'));
            tab.classList.add('active');
            const category = tab.dataset.category;
            if (window.gadgetData && window.gadgetData.length) {
                const filtered = window.gadgetData.filter(gadget => gadget.category === category);
                displayGadgets(filtered);
            } else {
                loadGadgets(category);
            }
        });
    });
}
