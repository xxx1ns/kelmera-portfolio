// ===== Год =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Мягкое появление при скролле (с эффектом Blur) =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Плавный "Магнит" для кнопок =====
if (window.innerWidth > 768) {
  const magneticItems = document.querySelectorAll('.magnetic');
  
  magneticItems.forEach(item => {
    let bounds = item.getBoundingClientRect();
    let mouseX = 0, mouseY = 0;
    let x = 0, y = 0;
    
    item.addEventListener('mousemove', (e) => {
      bounds = item.getBoundingClientRect();
      mouseX = e.clientX - bounds.left - bounds.width / 2;
      mouseY = e.clientY - bounds.top - bounds.height / 2;
    });

    item.addEventListener('mouseleave', () => {
      mouseX = 0;
      mouseY = 0;
    });

    function render() {
      x += (mouseX * 0.2 - x) * 0.08;
      y += (mouseY * 0.2 - y) * 0.08;
      item.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(render);
    }
    render();
  });
}