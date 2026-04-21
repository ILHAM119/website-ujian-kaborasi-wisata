const destinations = [
    { id: 1, name: "Bali - Pantai Kuta", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4", desc: "Bali adalah pulau dewata. Di Kuta, Anda bisa berselancar dan menikmati sunset.", history: "Dahulu Kuta adalah pelabuhan dagang utama di Bali selatan.", price: "Rp 1.500.000" },
    { id: 2, name: "Raja Ampat", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf", desc: "Surga bawah laut di Papua dengan keanekaragaman hayati tertinggi.", history: "Nama Raja Ampat berasal dari mitos empat raja yang menguasai gugusan pulau.", price: "Rp 5.000.000" },
    { id: 3, name: "Candi Borobudur", img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272", desc: "Candi Budha terbesar di dunia yang terletak di Magelang.", history: "Dibangun pada abad ke-8 oleh Dinasti Syailendra.", price: "Rp 750.000" },
    { id: 4, name: "Gunung Bromo", img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272", desc: "Menikmati sunrise yang magis di kawah aktif Jawa Timur.", history: "Dianggap suci oleh suku Tengger yang merayakan upacara Kasada.", price: "Rp 1.200.000" },
    { id: 5, name: "Labuan Bajo", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf", desc: "Gerbang menuju Pulau Komodo yang eksotis.", history: "Awalnya desa nelayan kecil yang kini mendunia.", price: "Rp 3.500.000" },
    { id: 6, name: "Danau Toba", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4", desc: "Danau vulkanik terbesar di dunia dengan Pulau Samosir di tengahnya.", history: "Terbentuk dari letusan supervulkan dahsyat ribuan tahun lalu.", price: "Rp 2.000.000" },
    { id: 7, name: "Wakatobi", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf", desc: "Taman nasional dengan keindahan terumbu karang luar biasa.", history: "Nama gabungan dari empat pulau besar: Wangi-wangi, Kaledupa, Tomia, Binongko.", price: "Rp 4.000.000" },
    { id: 8, name: "Tanah Lot", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4", desc: "Ikon Bali dengan pura di atas bongkahan batu besar.", history: "Didirikan oleh Dang Hyang Nirartha pada abad ke-16.", price: "Rp 500.000" },
    { id: 9, name: "Pulau Weh", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf", desc: "Titik nol kilometer Indonesia di ujung barat.", history: "Dikenal sejak zaman kuno sebagai tempat persinggahan pelaut.", price: "Rp 2.500.000" },
    { id: 10, name: "Toraja", img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272", desc: "Budaya pemakaman yang unik dan rumah adat Tongkonan.", history: "Dikenal dengan tradisi penghormatan leluhur yang kental.", price: "Rp 1.800.000" },
    { id: 11, name: "Derawan", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf", desc: "Berenang bersama ubur-ubur tanpa sengat di Kalimantan.", history: "Wilayah konservasi penyu hijau terbesar di Indonesia.", price: "Rp 3.000.000" },
    { id: 12, name: "Nusa Penida", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4", desc: "Tebing Kelingking yang ikonik dan air biru kristal.", history: "Dahulu dikenal sebagai pulau pengasingan tahanan.", price: "Rp 900.000" },
    { id: 13, name: "Gunung Rinjani", img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272", desc: "Pendakian dengan pemandangan Danau Segara Anak.", history: "Gunung berapi tertinggi kedua di Indonesia.", price: "Rp 1.600.000" },
    { id: 14, name: "Banyuwangi", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf", desc: "Blue Fire di Kawah Ijen yang mendunia.", history: "Dikenal sebagai 'The Sunrise of Java'.", price: "Rp 1.100.000" },
    { id: 15, name: "Belitung", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4", desc: "Negeri Laskar Pelangi dengan batu granit raksasa.", history: "Dahulu pusat penambangan timah terbesar.", price: "Rp 1.400.000" },
    { id: 16, name: "Yogyakarta", img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272", desc: "Kota budaya dengan Keraton dan kuliner Gudeg.", history: "Satu-satunya daerah istimewa yang dipimpin Sultan.", price: "Rp 800.000" },
    { id: 17, name: "Bunaken", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf", desc: "Diving di dinding karang vertikal Sulawesi Utara.", history: "Taman nasional laut pertama di Indonesia.", price: "Rp 2.800.000" },
    { id: 18, name: "Bandung", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4", desc: "Paris van Java dengan udara sejuk dan belanja fashion.", history: "Tempat Konferensi Asia Afrika pertama.", price: "Rp 700.000" },
    { id: 19, name: "Lombok", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf", desc: "Pantai Mandalika dan sirkuit balap internasional.", history: "Dikenal dengan suku Sasak yang ramah.", price: "Rp 1.300.000" },
    { id: 20, name: "Pulau Komodo", img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272", desc: "Melihat kadal purba terbesar di habitat aslinya.", history: "Situs Warisan Dunia UNESCO sejak 1991.", price: "Rp 3.200.000" },
    { id: 21, name: "Jakarta - Monas", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4", desc: "Ibukota dengan Monumen Nasional yang megah.", history: "Simbol perjuangan kemerdekaan rakyat Indonesia.", price: "Rp 400.000" }
];

// Render Destinations
const grid = document.getElementById('destinationGrid');
destinations.forEach(dest => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <img src="${dest.img}?auto=format&fit=crop&w=500&q=60" alt="${dest.name}">
        <div class="card-info">
            <h3>${dest.name}</h3>
            <p>${dest.desc.substring(0, 50)}...</p>
        </div>
    `;
    card.onclick = () => showDetail(dest);
    grid.appendChild(card);
});

function showDetail(dest) {
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <img src="${dest.img}" style="width:100%; border-radius:10px; margin-bottom:20px;">
        <h1>${dest.name}</h1>
        <p style="margin: 15px 0;"><strong>Deskripsi:</strong> ${dest.desc}</p>
        <p style="margin: 15px 0;"><strong>Sejarah:</strong> ${dest.history}</p>
        <p style="font-size: 1.5rem; color: #27ae60; font-weight: bold;">Harga: ${dest.price}</p>
        <button class="btn-buy" onclick="openPayment()">Beli Tiket Sekarang</button>
    `;
    openModal('detailModal');
}

function openModal(id) {
    document.getElementById(id).style.display = 'block';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

function openPayment() {
    closeModal('detailModal');
    openModal('paymentModal');
}

// Navigation Actions
document.getElementById('nav-home').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({top: 0, behavior: 'smooth'});
});

document.getElementById('nav-dest').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('destinations').scrollIntoView({behavior: 'smooth'});
});

document.getElementById('nav-contact').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('contact').scrollIntoView({behavior: 'smooth'});
});

document.getElementById('startAdventure').addEventListener('click', () => {
    document.getElementById('destinations').scrollIntoView({behavior: 'smooth'});
});

document.getElementById('startAdventure2').addEventListener('click', () => {
    document.getElementById('destinations').scrollIntoView({behavior: 'smooth'});
});

// Form Submissions
document.getElementById('paymentForm').onsubmit = (e) => {
    e.preventDefault();
    alert('Terima kasih ' + document.getElementById('payName').value + '! Pembayaran Anda sedang diproses. Silahkan transfer ke rekening yang dipilih.');
    closeModal('paymentModal');
};

document.getElementById('footerForm').onsubmit = (e) => {
    e.preventDefault();
    alert('Pesan Anda telah terkirim ke wisata indo!');
    e.target.reset();
};

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = "none";
    }
};

// Carousel functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        indicators[i].classList.remove('active');
    });
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

function goToSlide(index) {
    showSlide(index);
}

// Auto slide
setInterval(nextSlide, 5000);

// Initialize carousel
showSlide(0);