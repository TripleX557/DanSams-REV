// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('primary-navigation');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    const visible = navLinks.getAttribute('data-visible') === 'true';
    navLinks.setAttribute('data-visible', String(!visible));
    navToggle.setAttribute('aria-expanded', String(!visible));
  });
}

// Accessible slider
const slides = Array.from(document.querySelectorAll('.slides'));
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let current = 0;
let interval = null;
const AUTOPLAY_MS = 6000;

function showSlide(idx){
  slides.forEach((s,i)=>{
    s.classList.toggle('active', i===idx);
  });
  current = (idx + slides.length) % slides.length;
}

function nextSlide(){ showSlide(current + 1); }
function prevSlide(){ showSlide(current - 1); }

if(nextBtn) nextBtn.addEventListener('click', ()=>{ nextSlide(); resetAutoplay(); });
if(prevBtn) prevBtn.addEventListener('click', ()=>{ prevSlide(); resetAutoplay(); });

function startAutoplay(){
  stopAutoplay();
  interval = setInterval(nextSlide, AUTOPLAY_MS);
}
function stopAutoplay(){ if(interval) { clearInterval(interval); interval=null; } }
function resetAutoplay(){ stopAutoplay(); startAutoplay(); }

// Pause on hover for better accessibility
const sliderEl = document.querySelector('.slider');
if(sliderEl){
  sliderEl.addEventListener('mouseenter', stopAutoplay);
  sliderEl.addEventListener('mouseleave', startAutoplay);
}

// keyboard navigation
document.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowRight') { nextSlide(); resetAutoplay(); }
  if(e.key === 'ArrowLeft') { prevSlide(); resetAutoplay(); }
});

// init
if(slides.length){ showSlide(0); startAutoplay(); }
