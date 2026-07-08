document.addEventListener('DOMContentLoaded', () => {
    console.log('💡 Mind-Share Insight Board siap digunakan!');
    
    // Efek interaktif sederhana saat kartu diklik
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').innerText;
            alert(`Kamu sedang membaca insight tentang: "${title}"`);
        });
    });
});