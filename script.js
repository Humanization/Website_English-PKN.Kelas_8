const questions = [
    { q: "Apa tujuan utama dari Recount Text?", o: ["Menceritakan masa depan", "Menceritakan pengalaman masa lalu", "Menjelaskan cara membuat sesuatu", "Mengajak orang berdebat"], a: 1, e: "Tujuan Recount Text adalah menceritakan kembali peristiwa yang sudah terjadi." },
    { q: "Pancasila resmi disahkan pada tanggal...", o: ["1 Juni 1945", "17 Agustus 1945", "18 Agustus 1945", "20 Mei 1908"], a: 2, e: "Pancasila disahkan oleh PPKI pada 18 Agustus 1945 sebagai Dasar Negara." },
    { q: "Bagian yang berisi 'Who, When, Where' dalam Recount Text disebut...", o: ["Event", "Re-orientation", "Orientation", "Conflict"], a: 2, e: "Orientation memberikan informasi latar belakang seperti siapa, kapan, dan di mana." },
    { q: "Pancasila sebagai filter budaya asing merupakan fungsi sebagai...", o: ["Dasar Negara", "Pandangan Hidup", "Sumber Hukum", "Ideologi Tertutup"], a: 1, e: "Pandangan hidup berfungsi sebagai penyaring budaya agar sesuai dengan jati diri bangsa." },
    { q: "Bentuk Verb 2 dari 'Go' adalah...", o: ["Goed", "Gone", "Went", "Going"], a: 2, e: "'Go' adalah irregular verb, bentuk lampau keduanya adalah 'Went'." },
    { q: "Sila ke-3 Pancasila dilambangkan dengan...", o: ["Bintang", "Rantai", "Pohon Beringin", "Kepala Banteng"], a: 2, e: "Persatuan Indonesia dilambangkan dengan Pohon Beringin." },
    { q: "Urutan peristiwa dalam Recount Text disebut...", o: ["Orientation", "Events", "Description", "Resolution"], a: 1, e: "Events adalah bagian inti yang menceritakan kronologi kejadian." },
    { q: "Makna sila ke-4 adalah mengutamakan...", o: ["Keadilan", "Persatuan", "Musyawarah", "Ketuhanan"], a: 2, e: "Sila ke-4 menekankan pentingnya musyawarah untuk mufakat." },
    { q: "Kata keterangan waktu yang tepat untuk Recount Text adalah...", o: ["Next year", "Tomorrow", "Yesterday", "Every day"], a: 2, e: "Karena menceritakan masa lalu, kita menggunakan 'Yesterday' (Kemarin)." },
    { q: "Pancasila sebagai sumber hukum berarti...", o: ["Boleh diubah kapan saja", "Landasan semua peraturan", "Hanya untuk pejabat", "Tidak wajib ditaati"], a: 1, e: "Semua peraturan di Indonesia tidak boleh bertentangan dengan Pancasila." },
    { q: "Bagian penutup Recount Text disebut...", o: ["Orientation", "Events", "Conclusion", "Re-orientation"], a: 3, e: "Re-orientation adalah penutup yang berisi komentar atau kesan penulis." },
    { q: "Nilai instrumental Pancasila tertuang dalam...", o: ["Sila-sila", "UUD 1945 & UU", "Kebiasaan orang", "Keyakinan pribadi"], a: 1, e: "Nilai instrumental adalah penjabaran nilai dasar ke dalam peraturan hukum." },
    { q: "Verb 2 dari 'Study' adalah...", o: ["Studies", "Studying", "Studied", "Studyed"], a: 2, e: "Untuk regular verb berakhiran 'y' setelah konsonan, ganti 'y' menjadi 'ied' (Studied)." },
    { q: "Gotong royong adalah pengamalan sila ke-...", o: ["1", "2", "3", "5"], a: 3, e: "Gotong royong mencerminkan keadilan sosial bagi seluruh rakyat Indonesia." },
    { q: "Recount Text biasanya menggunakan tenses...", o: ["Simple Present", "Simple Past", "Future Tense", "Continuous"], a: 1, e: "Simple Past Tense digunakan untuk menyatakan aksi yang sudah selesai." },
    { q: "Fungsi Pancasila sebagai ciri khas bangsa disebut...", o: ["Dasar Negara", "Kepribadian Bangsa", "Sumber Hukum", "Ideologi"], a: 1, e: "Kepribadian bangsa berarti Pancasila memberikan corak khas yang membedakan Indonesia." },
    { q: "Verb 2 dari 'Buy' adalah...", o: ["Buyed", "Bought", "Bough", "Boughted"], a: 1, e: "Bentuk lampau dari 'Buy' (membeli) adalah 'Bought'." },
    { q: "Pokok pikiran kedua Pembukaan UUD 1945 adalah...", o: ["Persatuan", "Keadilan Sosial", "Kedaulatan Rakyat", "Ketuhanan"], a: 1, e: "Pokok pikiran kedua adalah keadilan sosial bagi seluruh rakyat." },
    { q: "Contoh 'Connectors' dalam Recount Text adalah...", o: ["Happy", "Run", "After that", "Big"], a: 2, e: "Connectors (penghubung) seperti 'After that' menunjukkan urutan waktu." },
    { q: "Sila ke-2 Pancasila mengajarkan kita tentang...", o: ["Ketuhanan", "Kemanusiaan", "Persatuan", "Keadilan"], a: 1, e: "Sila ke-2 menekankan pada nilai Kemanusiaan yang Adil dan Beradab." }
];

let currentIdx = 0, score = 0, hasAnswered = false;

function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden-section'));
    document.getElementById('sec-' + id).classList.remove('hidden-section');
    
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('bg-indigo-600', 'text-white');
        b.classList.add('bg-white', 'text-indigo-600');
    });
    
    const activeBtn = document.getElementById('btn-' + id);
    if(activeBtn) {
        activeBtn.classList.replace('bg-white', 'bg-indigo-600');
        activeBtn.classList.replace('text-indigo-600', 'text-white');
    }
}

function startQuiz() {
    currentIdx = 0; 
    score = 0;

    document.getElementById('quiz-intro').classList.add('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('quiz-content').classList.remove('hidden');

    loadQuestion();
}

function loadQuestion() {
    hasAnswered = false;
    const q = questions[currentIdx];

    document.getElementById('quiz-progress').innerText = `SOAL ${currentIdx + 1}/${questions.length}`;
    document.getElementById('quiz-score').innerText = `Skor: ${score}`;
    document.getElementById('question-text').innerText = q.q;

    document.getElementById('quiz-feedback-box').classList.add('hidden');

    const grid = document.getElementById('options-grid');
    grid.innerHTML = "";

    q.o.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = "quiz-option bg-white p-5 rounded-2xl text-left border-2 border-gray-100 font-medium hover:border-indigo-300 transition shadow-sm";
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(i, btn);
        grid.appendChild(btn);
    });
}

function checkAnswer(idx, btn) {
    if(hasAnswered) return;
    hasAnswered = true;

    const q = questions[currentIdx];

    const feedbackBox = document.getElementById('quiz-feedback-box');
    const status = document.getElementById('feedback-status');
    const explanation = document.getElementById('explanation-text');

    feedbackBox.classList.remove('hidden');
    explanation.innerText = q.e;

    const options = document.getElementById('options-grid').children;

    if(idx === q.a) {
        btn.classList.add('bg-green-50', 'border-green-500', 'text-green-700');
        status.innerText = "✅ BENAR!";
        status.className = "p-3 rounded-t-xl font-bold text-center bg-green-500 text-white";
        score += 5;
    } else {
        btn.classList.add('bg-red-50', 'border-red-500', 'text-red-700');
        options[q.a].classList.add('bg-green-50', 'border-green-500', 'text-green-700');
        status.innerText = "❌ KURANG TEPAT";
        status.className = "p-3 rounded-t-xl font-bold text-center bg-red-500 text-white";
    }

    document.getElementById('quiz-score').innerText = `Skor: ${score}`;
}

function nextQuestion() {
    currentIdx++;

    if(currentIdx < questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    document.getElementById('quiz-content').classList.add('hidden');
    document.getElementById('quiz-result').classList.remove('hidden');
    document.getElementById('final-score').innerText = score;
}

window.onload = () => showSection('inggris');