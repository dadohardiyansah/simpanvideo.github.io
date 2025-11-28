// --- KONFIGURASI API ---
// Anda HARUS mengganti ini dengan URL API Backend Anda sendiri
// Atau gunakan layanan API gratisan dari RapidAPI (misal: 'yt-converter')
const API_URL = "https://api-buatan-anda.com/convert"; 

function checkVideo() {
    const url = document.getElementById('videoUrl').value;
    const loading = document.getElementById('loading');
    const resultArea = document.getElementById('resultArea');
    const errorMsg = document.getElementById('error');

    if (!url) {
        alert("Masukkan URL video dulu!");
        return;
    }

    // Reset tampilan
    resultArea.classList.add('hidden');
    errorMsg.classList.add('hidden');
    loading.classList.remove('hidden');

    // SIMULASI REQUEST (Karena kita tidak punya backend nyata di sini)
    // Dalam praktiknya, Anda akan menggunakan fetch() ke API
    setTimeout(() => {
        // Ini contoh data palsu agar Anda melihat tampilannya bekerja
        const mockData = {
            title: "Contoh Video Hasil Download",
            thumbnail: "https://via.placeholder.com/640x360.png?text=Thumbnail+Video", 
            valid: true
        };

        loading.classList.add('hidden');

        if(mockData.valid) {
            document.getElementById('thumbImg').src = mockData.thumbnail;
            document.getElementById('videoTitle').innerText = mockData.title;
            resultArea.classList.remove('hidden');
        } else {
            errorMsg.innerText = "Video tidak ditemukan atau URL salah.";
            errorMsg.classList.remove('hidden');
        }
    }, 1500);
}

function download(type) {
    const url = document.getElementById('videoUrl').value;
    alert(`Meminta server untuk mengunduh format: ${type.toUpperCase()}...\n(Anda perlu menghubungkan backend API agar fungsi ini jalan)`);
    
    // CONTOH KODE UNTUK MENGHUBUNGKAN KE API NYATA:
    /*
    window.location.href = `${API_URL}?url=${url}&format=${type}`;
    */
}
