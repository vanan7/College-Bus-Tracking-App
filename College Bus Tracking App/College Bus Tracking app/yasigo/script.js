// Create animated dots
document.addEventListener('DOMContentLoaded', function() {
    const dotsContainer = document.getElementById('animatedDots');
    
    // Create 20 animated dots
    for (let i = 0; i < 20; i++) {
      const dot = document.createElement('div');
      dot.className = 'dot';
      
      // Random position
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      
      // Animation delay
      dot.style.animationDelay = `${i * 0.2}s`;
      
      dotsContainer.appendChild(dot);
    }
    
    // Handle continue button click
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.addEventListener('click', function() {
      // Navigate to dashboard.html
      window.location.href = 'dashboard.html';
    });
  });