// State tracking
let isLoggedIn = false;

// Handle Login Form Submit
loginForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevents page refresh
  
  // Update State
  isLoggedIn = true;
  
  // Hide Login Button & Show User Profile
  loginBtn.classList.add('hidden');
  userProfile.classList.remove('hidden');
  
  // Close Login Modal
  loginModal.classList.add('hidden');
});