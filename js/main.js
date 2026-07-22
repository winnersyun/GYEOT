const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  items.forEach(i=>io.observe(i));

  const navToggle = document.querySelector('.nav-toggle');
  const mobilePanel = document.querySelector('.mobile-panel');
  navToggle.addEventListener('click', ()=>{
    const isOpen = mobilePanel.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  mobilePanel.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=>{
      mobilePanel.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // --- 상담 신청 폼: Netlify Forms로 실제 전송 ---
  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  const formErr = document.getElementById('formErr');
  if (contactForm) {
    contactForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      formErr.style.display = 'none';
      const data = new URLSearchParams(new FormData(contactForm)).toString();
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data
      })
      .then(() => {
        formMsg.style.display = 'block';
        contactForm.reset();
      })
      .catch(() => {
        formErr.style.display = 'block';
      });
    });
  }
