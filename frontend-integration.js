// Add this to your pranasetu.html inside the <script> section

// API Configuration
const API_URL = 'http://localhost:5000/api';

// ============================================
// USER AUTHENTICATION
// ============================================

// Register User
async function registerUser(email, password, fullName) {
  try {
    const response = await fetch(`${API_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password, fullName })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error);
    }

    const data = await response.json();
    console.log('Registration successful:', data);
    return data;
  } catch (error) {
    console.error('Registration error:', error);
    alert('Error: ' + error.message);
  }
}

// Login User
async function loginUser(email, password) {
  try {
    const response = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error);
    }

    const data = await response.json();
    console.log('Login successful:', data);
    
    // Store user ID in localStorage
    localStorage.setItem('userId', data.user.id);
    localStorage.setItem('userEmail', data.user.email);
    
    return data;
  } catch (error) {
    console.error('Login error:', error);
    alert('Error: ' + error.message);
  }
}

// Get User Profile
async function getUserProfile(userId) {
  try {
    const response = await fetch(`${API_URL}/users/profile/${userId}`);
    const data = await response.json();
    console.log('User profile:', data);
    return data;
  } catch (error) {
    console.error('Profile error:', error);
  }
}

// Update User Profile
async function updateUserProfile(userId, fullName, email) {
  try {
    const response = await fetch(`${API_URL}/users/profile/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fullName, email })
    });

    const data = await response.json();
    console.log('Profile updated:', data);
    return data;
  } catch (error) {
    console.error('Update error:', error);
  }
}

// ============================================
// HEALTH DATA
// ============================================

// Log Health Data
async function logHealthData(heartRate, bloodPressure, oxygenLevel, temperature) {
  try {
    const response = await fetch(`${API_URL}/health/log`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ heartRate, bloodPressure, oxygenLevel, temperature })
    });

    const data = await response.json();
    console.log('Health data logged:', data);
    return data;
  } catch (error) {
    console.error('Health log error:', error);
    alert('Error logging health data: ' + error.message);
  }
}

// Get Health History
async function getHealthHistory(userId) {
  try {
    const response = await fetch(`${API_URL}/health/history/${userId}`);
    const data = await response.json();
    console.log('Health history:', data);
    return data;
  } catch (error) {
    console.error('History error:', error);
  }
}

// Check Backend Status
async function checkBackendStatus() {
  try {
    const response = await fetch(`${API_URL}/health/status`);
    const data = await response.json();
    console.log('Backend status:', data);
    return data;
  } catch (error) {
    console.error('Backend is not running!');
    return null;
  }
}

// ============================================
// USAGE EXAMPLES
// ============================================

// Call these functions when users interact with your UI:

// Example: On registration form submit
/*
document.getElementById('registerBtn').addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const fullName = document.getElementById('fullName').value;
  
  await registerUser(email, password, fullName);
});
*/

// Example: On login form submit
/*
document.getElementById('loginBtn').addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  await loginUser(email, password);
});
*/

// Example: On health data form submit
/*
document.getElementById('logHealthBtn').addEventListener('click', async () => {
  const heartRate = parseInt(document.getElementById('heartRate').value);
  const bloodPressure = document.getElementById('bloodPressure').value;
  const oxygenLevel = parseInt(document.getElementById('oxygenLevel').value);
  const temperature = parseFloat(document.getElementById('temperature').value);
  
  await logHealthData(heartRate, bloodPressure, oxygenLevel, temperature);
});
*/

// Check if backend is running on page load
window.addEventListener('load', () => {
  checkBackendStatus();
});
