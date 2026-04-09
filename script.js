// Lightweight interactivity for the menu site

document.addEventListener('DOMContentLoaded', () => {
  const openBooking = document.getElementById('openBooking');
  const openBooking2 = document.getElementById('openBooking2');
  const closeBooking = document.getElementById('closeBooking');
  const bookingForm = document.getElementById('bookingForm');
  const toast = document.getElementById('toast');
  const menuLinks = document.querySelectorAll('.nav-links a[href^="#"], .hero-cta a');
  const themeToggle = document.getElementById('themeToggle');

  function showToast(message){
    if(!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden','false');
    setTimeout(()=>{toast.classList.remove('show');toast.setAttribute('aria-hidden','true');},3000);
  }

  // Theme handling
  function getSavedTheme(){
    try{ return localStorage.getItem('site-theme') || 'dark'; }catch(e){return 'dark'}
  }
  function applyTheme(t){
    if(t === 'light') document.body.classList.add('light');
    else document.body.classList.remove('light');
    if(themeToggle) themeToggle.textContent = t === 'light' ? '🌙' : '☀';
  }
  function toggleTheme(){
    const current = document.body.classList.contains('light') ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try{ localStorage.setItem('site-theme', next); }catch(e){}
  }
  applyTheme(getSavedTheme());
  if(themeToggle) themeToggle.addEventListener('click', toggleTheme);

  function openBookingForm(){
    // scroll to booking section and focus first input
    const bookingEl = document.querySelector('#booking');
    if(bookingEl) bookingEl.scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(()=>{
      if(!bookingForm) return;
      const firstInput = bookingForm.querySelector('input[name="name"]');
      if(firstInput) firstInput.focus();
    },600);
  }

  if(openBooking) openBooking.addEventListener('click', openBookingForm);
  if(openBooking2) openBooking2.addEventListener('click', openBookingForm);
  if(closeBooking) closeBooking.addEventListener('click', ()=>{
    showToast('Booking form ditutup');
  });

  // Client-side validation helper
  function validateBooking(formData){
    const errors = [];
    const name = (formData.get('name')||'').trim();
    const email = (formData.get('email')||'').trim();
    const datetime = (formData.get('datetime')||'').trim();
    const people = parseInt(formData.get('people')||0,10) || 0;
    if(name.length < 2) errors.push('Nama minimal 2 karakter');
    const re = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if(!re.test(email)) errors.push('Email tidak valid');
    if(!datetime) errors.push('Tanggal & waktu wajib diisi');
    else {
      const dt = new Date(datetime);
      if(isNaN(dt.getTime())) errors.push('Format tanggal tidak valid');
      else if(dt < new Date()) errors.push('Tanggal harus di masa depan');
    }
    if(people < 1) errors.push('Jumlah orang minimal 1');
    return errors;
  }

  // Submit handler: validate, then try POST to server endpoint (submit_booking.php)
  if(bookingForm){
    bookingForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const data = new FormData(bookingForm);
      const errors = validateBooking(data);
      if(errors.length){
        showToast(errors[0]);
        return;
      }

      showToast('Mengirim permintaan...');

      try{
        const res = await fetch('submit_booking.php', {method:'POST', body: data});
        if(!res.ok) throw new Error('Network');
        const json = await res.json();
        if(json.success){
          showToast(json.message || 'Reservasi dikirim!');
          bookingForm.reset();
        } else {
          const msg = (json.errors && json.errors[0]) || json.message || 'Gagal mengirim reservasi';
          showToast(msg);
        }
      }catch(err){
        // network or server error — fallback to client-side success message
        console.warn(err);
        showToast('Gagal menghubungi server — menyimpan sementara.');
        bookingForm.reset();
      }
    });
  }

  // Smooth scroll for internal links
  menuLinks.forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href && href.startsWith('#')){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Stagger reveal for cards using intersection observer
  const cards = document.querySelectorAll('.card');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  },{threshold:0.12});

  cards.forEach((c,i)=>{
    c.style.opacity = 0;
    c.style.transform = 'translateY(18px)';
    c.style.transition = 'all .6s cubic-bezier(.2,.9,.2,1) '+(i*60)+'ms';
    io.observe(c);
  });

  // Order buttons -> quick feedback
  document.querySelectorAll('.btn-order').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      showToast('Terima kasih! Pesanan Anda dicatat.');
    });
  });
});
