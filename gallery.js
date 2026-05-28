const galleryImages = [
    'img/g1.jpg',
    'img/g2.jpg',
    'img/g3.jpg',
    'img/g4.jpg',
    'img/g5.jpg',
    'img/g6.jpg'
];

function openModal(index){
    const modal = document.getElementById('galleryModal');
    const img = document.getElementById('modalImg');
    img.src = galleryImages[index];
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModalBtn() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function closeModal(e) {
    if(e.target === document.getElementById('galleryModal')){
        closeModalBtn();
    }
}

document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeModalBtn();
});