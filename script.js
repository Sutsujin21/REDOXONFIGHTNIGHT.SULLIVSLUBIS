// 1. Inisialisasi AOS (Animate On Scroll)
AOS.init({
    duration: 1000, 
    once: false,    
    mirror: true,   
    offset: 100     
});

// 2. Sidebar & Theme Logic
const sidebar = document.getElementById('sidebar');
const themeBtn = document.getElementById('theme-checkbox');
const openNav = document.getElementById('open-nav');
const closeNav = document.getElementById('close-nav');

// Buka Sidebar
openNav.onclick = () => {
    sidebar.classList.add('active');
};

// Tutup Sidebar
closeNav.onclick = () => {
    sidebar.classList.remove('active');
};

// Tutup Sidebar Otomatis & Smooth Scroll untuk Navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.onclick = function(e) {
        e.preventDefault();
        
        // Tutup sidebar jika sedang terbuka
        sidebar.classList.remove('active');

        // Scroll halus ke target
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Offset agar tidak tertutup navbar
                behavior: 'smooth'
            });
        }
    };
});

// Switcher Tema (Dark/Light)
themeBtn.onchange = (e) => {
    document.body.className = e.target.checked ? 'light-theme' : 'dark-theme';
};

// 3. Modal & Seat Booking Logic
function openModal() {
    const modal = document.getElementById('bookingModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Lock scroll
    renderSeats();
}

function closeModal() {
    const modal = document.getElementById('bookingModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Unlock scroll
}

function renderSeats() {
    const map = document.getElementById('seatMap');
    if (!map) return;
    
    map.innerHTML = '';
    
    // Membuat 40 kursi secara dinamis
    for(let i = 1; i <= 40; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.title = `Seat ${i}`;
        
        seat.onclick = function() {
            this.classList.toggle('selected');
        };
        
        map.appendChild(seat);
    }
}

// 4. Global Event Listeners
window.onclick = (e) => {
    const modal = document.getElementById('bookingModal');
    if (e.target === modal) {
        closeModal();
    }
};

// Form Submission (Simulasi Pembayaran)
const ticketForm = document.getElementById('ticketForm');
if (ticketForm) {
    ticketForm.onsubmit = (e) => {
        e.preventDefault();
        const selectedSeats = document.querySelectorAll('.seat.selected').length;
        const name = ticketForm.querySelector('input[type="text"]').value;
        
        if (selectedSeats > 0) {
            alert(`Terima kasih, ${name}!\n\nPesanan Berhasil!\nAnda telah memilih ${selectedSeats} kursi.\nSilakan cek email untuk instruksi pembayaran.`);
            closeModal();
            ticketForm.reset();
        } else {
            alert('Silakan pilih minimal satu kursi di denah Octagon!');
        }
    };
}

// 5. Navbar Color Change on Scroll
window.onscroll = () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(0, 0, 0, 0.9)';
        nav.style.padding = '10px 8%';
    } else {
        nav.style.background = 'rgba(0, 0, 0, 0.7)';
        nav.style.padding = '15px 8%';
    }
};