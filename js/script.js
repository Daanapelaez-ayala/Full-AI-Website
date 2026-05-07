// Load gadgets data
async function loadGadgets() {
    try {
        const response = await fetch('js/gadgets.json');
        const data = await response.json();
        displayGadgets(data.gadgets);
    } catch (error) {
        console.error('Error loading gadgets:', error);
    }
}

// Display gadgets
function displayGadgets(gadgets) {
    const container = document.getElementById('gadgetsContainer');
    container.innerHTML = '';
    
    gadgets.forEach(gadget => {
        const card = document.createElement('div');
        card.className = 'gadget-card';
        card.innerHTML = `
            <div class="gadget-icon">${gadget.icon}</div>
            <div class="gadget-content">
                <h3>${gadget.name}</h3>
                <p>${gadget.description}</p>
                <p class="price">${gadget.price}</p>
                <p><strong>Features:</strong></p>
                <ul style="margin-left: 1rem; color: #666;">
                    ${gadget.features.map(f => `<li>✓ ${f}</li>`).join('')}
                </ul>
            </div>
        `;
        container.appendChild(card);
    });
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
    loadGadgets();
    loadGyms();
});
