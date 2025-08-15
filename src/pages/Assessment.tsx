import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { ArrowLeft, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/Footer";

const quizData = {
    id: {
        title: "Tes Kemampuan Awal",
        button_show: "Tampilkan Semua Jawaban",
        button_hide: "Sembunyikan Semua Jawaban",
        back_to_module: "Kembali ke Modul",
        topics: [
            {
                title: "1.4.1.1.1 Siklus Mesin Kalor",
                questions: [
                    { q: "Apa tujuan utama dari siklus mesin kalor?", o: ["Mengubah kerja mekanik menjadi panas", "Mengubah energi panas menjadi kerja mekanik", "Mendinginkan mesin", "Membuang gas sisa"], a: 1 },
                    { q: "Siklus manakah yang menjadi dasar mesin bensin dengan pembakaran volume konstan?", o: ["Siklus Diesel", "Siklus Joule", "Siklus Otto", "Siklus Ganda"], a: 2 },
                    { q: "Mengapa mesin diesel umumnya lebih efisien daripada mesin bensin?", o: ["Karena menggunakan bahan bakar yang lebih mahal", "Karena memiliki rasio kompresi yang lebih tinggi", "Karena putarannya lebih cepat", "Karena ukurannya lebih kecil"], a: 1 },
                    { q: "Dalam rumus efisiensi η = W / Q1, apa yang dilambangkan oleh 'W'?", o: ["Panas yang terbuang", "Total panas yang masuk", "Kerja mekanik yang dihasilkan", "Suhu mesin"], a: 2 },
                    { q: "Proses apa saja yang umumnya ada dalam satu siklus mesin kalor?", o: ["Hanya kompresi dan ekspansi", "Kompresi, pemasukan panas, ekspansi, pembuangan panas", "Pemasukan bahan bakar dan pembuangan gas", "Pendinginan dan pelumasan"], a: 1 },
                    { q: "Apa yang dimaksud dengan 'fluida kerja' dalam konteks mesin kalor?", o: ["Minyak pelumas mesin", "Air pendingin mesin", "Zat yang menyerap panas dan melakukan kerja", "Bahan bakar sebelum dibakar"], a: 2 },
                    { q: "Siklus praktis (nyata) selalu kurang efisien dibandingkan siklus ideal. Mengapa?", o: ["Karena adanya gesekan dan kehilangan panas", "Karena model ideal salah", "Karena bahan bakar tidak sempurna", "Karena mesin terlalu panas"], a: 0 },
                    { q: "Pada siklus Diesel, pada kondisi apa panas ditambahkan (pembakaran terjadi)?", o: ["Volume konstan", "Suhu konstan", "Tekanan konstan", "Entropi konstan"], a: 2 },
                    { q: "Berapa efisiensi termal khas untuk mesin siklus Diesel?", o: ["10-20%", "25-30%", "35-45%", "50-60%"], a: 2 },
                    { q: "Jika panas yang masuk (Q1) adalah 1000 kJ dan panas yang terbuang (Q2) adalah 600 kJ, berapa kerja (W) yang dihasilkan?", o: ["1600 kJ", "600 kJ", "1000 kJ", "400 kJ"], a: 3 },
                ]
            },
            {
                title: "1.4.1.1.2 Siklus Gas Ideal",
                questions: [
                    { q: "Siklus Joule (Brayton) adalah model teoretis untuk mesin jenis apa?", o: ["Mesin Diesel", "Mesin Bensin", "Turbin Gas", "Mesin Uap"], a: 2 },
                    { q: "Proses 1→2 dalam diagram P-V siklus Diesel ideal adalah...", o: ["Penambahan panas isobarik", "Ekspansi adiabatik", "Kompresi adiabatik", "Pembuangan panas isokhorik"], a: 2 },
                    { q: "Apa yang dimaksud dengan 'rasio cut-off' (ρ) dalam siklus Diesel?", o: ["Rasio kompresi", "Rasio volume setelah dan sebelum pembakaran (V3/V2)", "Rasio panas spesifik", "Rasio efisiensi"], a: 1 },
                    { q: "Apa tujuan dari 'valve overlap' pada diagram waktu katup?", o: ["Menghemat bahan bakar", "Meningkatkan tekanan kompresi", "Membantu membersihkan sisa gas buang (scavenging)", "Mendinginkan katup"], a: 2 },
                    { q: "Mesin 'double-acting' berarti...", o: ["Memiliki dua silinder", "Fluida kerja bekerja pada kedua sisi piston", "Menggunakan dua jenis bahan bakar", "Memiliki dua crankshaft"], a: 1 },
                    { q: "Siklus Ganda (Dual Cycle) adalah model yang paling akurat untuk jenis mesin apa?", o: ["Mesin diesel kecepatan rendah", "Mesin diesel modern berkecepatan tinggi", "Mesin bensin kuno", "Turbin uap"], a: 1 },
                    { q: "Pada siklus Otto, penambahan dan pembuangan panas terjadi pada...", o: ["Tekanan konstan", "Volume konstan", "Suhu konstan", "Tekanan dan volume bervariasi"], a: 1 },
                    { q: "Apa yang dilambangkan oleh 'γ' (gamma) dalam rumus efisiensi termal?", o: ["Rasio kompresi", "Rasio cut-off", "Rasio panas spesifik (Cp/Cv)", "Konstanta gas"], a: 2 },
                    { q: "Kapan katup buang mulai terbuka (EVO) pada mesin 4-tak?", o: ["Tepat di Titik Mati Bawah (TMB)", "Sebelum Titik Mati Bawah (TMB)", "Setelah Titik Mati Atas (TMA)", "Tepat di Titik Mati Atas (TMA)"], a: 1 },
                    { q: "Mesin apa yang hampir semuanya berjenis 'single-acting' saat ini?", o: ["Mesin uap", "Kompresor besar", "Hampir semua mesin pembakaran dalam modern", "Pompa hidrolik"], a: 2 },
                ]
            },
            {
                title: "1.4.1.1.3 Atomisasi & Pembakaran",
                questions: [
                    { q: "Apa itu proses atomisasi bahan bakar?", o: ["Pemanasan bahan bakar", "Pencampuran bahan bakar dengan oli", "Pemecahan bahan bakar menjadi partikel kecil", "Penyaringan bahan bakar"], a: 2 },
                    { q: "Tahap pertama dalam proses pembakaran diesel adalah...", o: ["Rapid Combustion", "Ignition Delay", "Controlled Combustion", "After Burning"], a: 1 },
                    { q: "Faktor apa yang SANGAT mempengaruhi kualitas atomisasi?", o: ["Warna bahan bakar", "Tekanan injeksi", "Suhu udara luar", "Kecepatan kapal"], a: 1 },
                    { q: "Apa fungsi dari 'swirl' (pusaran) udara di dalam silinder?", o: ["Mendinginkan silinder", "Membantu mencampur bahan bakar dengan udara", "Mengurangi gesekan piston", "Meningkatkan tekanan"], a: 1 },
                    { q: "Unsur kimia apa dalam bahan bakar yang memiliki nilai kalor tertinggi?", o: ["Karbon (C)", "Belerang (S)", "Oksigen (O)", "Hidrogen (H)"], a: 3 },
                    { q: "Mengapa unsur Vanadium (V) dan Natrium (Na) tidak diinginkan dalam bahan bakar?", o: ["Mengurangi nilai kalor", "Menyebabkan korosi suhu tinggi", "Menyumbat filter", "Meningkatkan emisi asap"], a: 1 },
                    { q: "Apa yang terjadi jika nozel injektor tersumbat?", o: ["Mesin menjadi lebih efisien", "Atomisasi buruk dan pembakaran tidak sempurna", "Tekanan kompresi meningkat", "Bahan bakar tidak akan masuk sama sekali"], a: 1 },
                    { q: "Berapa tekanan injeksi yang umum pada sistem bahan bakar diesel modern?", o: ["10-50 bar", "50-100 bar", "150-2000 bar", "Di atas 3000 bar"], a: 2 },
                    { q: "Tahap pembakaran di mana sebagian besar tenaga dihasilkan secara terkontrol adalah...", o: ["Ignition Delay", "Rapid Combustion", "Controlled Combustion", "After Burning"], a: 2 },
                    { q: "Nilai Kalor (Calorific Value) adalah ukuran dari...", o: ["Kekentalan bahan bakar", "Titik nyala bahan bakar", "Panas yang dilepaskan saat pembakaran", "Berat jenis bahan bakar"], a: 2 },
                ]
            },
            {
                title: "1.4.1.1.4 Jenis-jenis Mesin",
                questions: [
                    { q: "Mesin diesel kapal yang beroperasi pada 60-150 RPM diklasifikasikan sebagai...", o: ["High Speed", "Medium Speed", "Low Speed", "Super High Speed"], a: 2 },
                    { q: "Mesin 2-tak dengan crosshead umumnya digunakan untuk apa?", o: ["Generator darurat", "Propulsi utama kapal besar", "Pompa kargo", "Kapal pesiar kecil"], a: 1 },
                    { q: "Apa keuntungan utama dari mesin tipe 'V' dibandingkan tipe 'in-line'?", o: ["Lebih mudah dirawat", "Lebih hemat bahan bakar", "Lebih kompak dan rasio daya-berat lebih baik", "Lebih senyap"], a: 2 },
                    { q: "Mesin kecepatan menengah yang digunakan untuk propulsi utama biasanya memerlukan komponen tambahan, yaitu...", o: ["Supercharger", "Intercooler", "Gearbox pengurang kecepatan", "Flywheel yang lebih besar"], a: 2 },
                    { q: "MAN B&W dan Wärtsilä (Sulzer) adalah produsen terkenal untuk jenis mesin apa?", o: ["High Speed", "Medium Speed", "Low Speed", "Semua jenis"], a: 2 },
                    { q: "Mesin bantu (auxiliary engine) di kapal paling sering digunakan untuk...", o: ["Memutar baling-baling", "Menggerakkan generator listrik", "Membantu mesin utama saat start", "Sebagai cadangan propulsi"], a: 1 },
                    { q: "Konstruksi piston jenis 'trunk piston' umum ditemukan pada mesin...", o: ["Low Speed 2-tak", "Medium dan High Speed 4-tak", "Turbin gas", "Mesin uap"], a: 1 },
                    { q: "Apa ciri khas mesin 'Dual Fuel'?", o: ["Memiliki dua sistem pelumasan", "Dapat beroperasi menggunakan gas dan bahan bakar cair", "Memiliki dua crankshaft", "Dapat berputar dua arah"], a: 1 },
                    { q: "Mesin dengan bore besar (large-bore) hampir selalu memiliki komponen...", o: ["Busi (spark plug)", "Karburator", "Piston rod dan crosshead", "Timing belt"], a: 2 },
                    { q: "Mesin kecepatan tinggi (High Speed Engine) memiliki rentang putaran...", o: ["Di bawah 300 RPM", "300-1000 RPM", "1000-5000 RPM", "Di atas 5000 RPM"], a: 2 },
                ]
            },
            {
                title: "1.4.1.1.5 Prinsip-prinsip Mesin",
                questions: [
                    { q: "Berapa kali putaran crankshaft yang dibutuhkan untuk satu siklus kerja pada mesin 4-tak?", o: ["Satu putaran (360°)", "Dua putaran (720°)", "Empat putaran (1440°)", "Setengah putaran (180°)"], a: 1 },
                    { q: "Apa yang dihisap masuk ke silinder pada langkah hisap mesin diesel?", o: ["Campuran udara dan bahan bakar", "Hanya bahan bakar", "Hanya udara", "Gas buang sisa"], a: 2 },
                    { q: "Bagaimana proses penyalaan bahan bakar terjadi pada mesin diesel?", o: ["Dengan percikan busi", "Dengan api dari luar", "Menyala sendiri karena suhu dan tekanan tinggi dari kompresi", "Dengan injeksi bahan bakar panas"], a: 2 },
                    { q: "Tujuan utama dari supercharging adalah...", o: ["Mendinginkan mesin", "Mengurangi suara mesin", "Meningkatkan jumlah udara yang masuk ke silinder", "Menyaring udara masuk"], a: 2 },
                    { q: "Distribusi energi terbesar dari bahan bakar pada mesin diesel modern yang efisien adalah menjadi...", o: ["Panas ke media pendingin", "Energi di gas buang", "Kerja bermanfaat (output)", "Hilang karena gesekan"], a: 2 },
                    { q: "Berapa kali putaran crankshaft yang dibutuhkan untuk satu siklus kerja pada mesin 2-tak?", o: ["Satu putaran (360°)", "Dua putaran (720°)", "Setengah putaran (180°)", "Tergantung kecepatan"], a: 0 },
                    { q: "Mengapa tekanan injeksi bahan bakar harus sangat tinggi?", o: ["Agar bahan bakar tidak membeku", "Untuk memastikan atomisasi yang halus dan penetrasi yang baik", "Untuk mendorong piston lebih kuat", "Agar sesuai dengan tekanan kompresi"], a: 1 },
                    { q: "Efisiensi Mekanis (Mechanical Efficiency) adalah perbandingan antara...", o: ["Daya Indikasi dan Daya Rem (Brake Power)", "Daya Rem (Brake Power) dan Daya Indikasi", "Konsumsi bahan bakar dan daya", "Panas masuk dan kerja keluar"], a: 1 },
                    { q: "Pada mesin 2-tak, proses masuknya udara segar dan keluarnya gas buang terjadi hampir bersamaan. Proses ini disebut...", o: ["Kompresi", "Ekspansi", "Pembilasan (Scavenging)", "Injeksi"], a: 2 },
                    { q: "Menurut persamaan gas ideal (PV=mRT), jika volume (V) dikurangi saat kompresi, apa yang terjadi pada tekanan (P) dan suhu (T)?", o: ["Keduanya turun", "P naik, T turun", "P turun, T naik", "Keduanya naik"], a: 3 },
                ]
            },
            {
                title: "1.4.1.1.6.a Detail Mesin 2-Tak Bore Besar",
                questions: [
                    { q: "Apa fungsi utama dari crosshead pada mesin 2-tak bore besar?", o: ["Menghubungkan piston langsung ke crankshaft", "Menyerap gaya samping dari connecting rod", "Membuka dan menutup port bilas", "Mendinginkan piston"], a: 1 },
                    { q: "Udara bilas (scavenge air) masuk ke dalam silinder melalui...", o: ["Katup hisap di cylinder head", "Lubang-lubang di mahkota piston", "Scavenging ports di bagian bawah liner", "Turbocharger langsung"], a: 2 },
                    { q: "Di mana letak katup buang (exhaust valve) pada mesin 2-tak modern kecepatan rendah?", o: ["Di sisi blok silinder", "Di bagian bawah liner silinder", "Di tengah cylinder head", "Menempel pada piston"], a: 2 },
                    { q: "Komponen apa yang mencegah kebocoran minyak dari crankcase ke ruang bilas?", o: ["Cincin piston (piston rings)", "Piston rod gland box (stuffing box)", "Katup pelepas karter", "Bantalan utama (main bearing)"], a: 1 },
                    { q: "Mengapa crankcase pada mesin 2-tak bore besar terpisah dari silinder?", o: ["Untuk mempermudah perakitan", "Untuk mengurangi berat mesin", "Untuk mencegah kontaminasi minyak pelumas oleh sisa pembakaran", "Agar bisa menggunakan piston yang lebih pendek"], a: 2 },
                    { q: "Material apa yang umum digunakan untuk mahkota piston (piston crown) karena harus tahan panas tinggi?", o: ["Aluminium", "Besi cor", "Baja paduan tahan panas", "Logam putih (white metal)"], a: 2 },
                    { q: "Apa tujuan dari katup pelepas silinder (cylinder relief valve)?", o: ["Mengatur tekanan kompresi", "Membuang gas buang", "Mencegah tekanan berlebih yang berbahaya di dalam silinder", "Memasukkan udara start"], a: 2 },
                    { q: "Bagaimana minyak pelumas untuk pendinginan piston disalurkan ke piston?", o: ["Melalui lubang di crankshaft dan connecting rod", "Disemprotkan dari bawah oleh nozel", "Dicampur dengan bahan bakar", "Melalui pipa teleskopik atau mekanisme lengan ayun"], a: 3 },
                    { q: "Struktur vertikal yang menghubungkan bedplate dengan blok silinder disebut...", o: ["A-Frame", "Cylinder Head", "Guides", "Diafragma"], a: 0 },
                    { q: "Keunggulan utama mesin 2-tak kecepatan rendah adalah...", o: ["Putaran yang sangat cepat", "Ukuran yang sangat kompak", "Torsi tinggi pada RPM rendah", "Perawatan yang lebih mudah"], a: 2 },
                ]
            },
            {
                title: "1.4.1.1.6.b Mesin 4-Tak Kecepatan Sedang & Tinggi",
                questions: [
                    { q: "Jenis piston apa yang digunakan pada mesin 4-tak kecepatan sedang yang juga berfungsi menahan gaya samping?", o: ["Crosshead piston", "Trunk piston", "Composite piston", "Double-acting piston"], a: 1 },
                    { q: "Berapa jumlah katup hisap dan buang yang umum pada cylinder head mesin 4-tak modern?", o: ["1 hisap, 1 buang", "2 hisap, 1 buang", "1 hisap, 2 buang", "2 hisap, 2 buang"], a: 3 },
                    { q: "Mengapa mesin kecepatan sedang sering memerlukan gearbox untuk propulsi utama?", o: ["Untuk meningkatkan kecepatan mesin", "Untuk mengurangi kecepatan mesin agar sesuai untuk baling-baling", "Untuk membalik arah putaran", "Untuk mendinginkan mesin"], a: 1 },
                    { q: "Keuntungan utama dari mesin tipe 'V' dibandingkan tipe 'in-line' adalah...", o: ["Lebih senyap", "Lebih mudah dirawat", "Rasio daya-terhadap-berat yang lebih baik dan lebih kompak", "Menggunakan lebih sedikit bahan bakar"], a: 2 },
                    { q: "Apa aplikasi paling umum untuk mesin diesel kecepatan tinggi di kapal?", o: ["Propulsi utama kapal tanker", "Penggerak pompa kargo besar", "Penggerak generator listrik", "Penggerak bow thruster"], a: 2 },
                    { q: "Metode start mana yang TIDAK umum digunakan untuk mesin bantu?", o: ["Pneumatik (Udara)", "Listrik", "Hidrolik", "Manual dengan engkol tangan"], a: 3 },
                    { q: "Apa fungsi utama dari governor?", o: ["Mengatur waktu injeksi bahan bakar", "Menjaga kecepatan mesin tetap konstan saat beban berubah", "Meningkatkan tekanan pelumasan", "Membuka katup buang"], a: 1 },
                    { q: "Bagaimana piston pada mesin 4-tak kecepatan sedang biasanya didinginkan?", o: ["Oleh air pendingin yang bersirkulasi di dalamnya", "Oleh udara bilas", "Oleh semprotan minyak pelumas dari bawah", "Tidak memerlukan pendinginan khusus"], a: 2 },
                    { q: "Liner silinder yang dapat diganti dan dikelilingi langsung oleh air pendingin disebut...", o: ["Dry liner", "Monobloc liner", "Wet liner", "Integrated liner"], a: 2 },
                    { q: "Pada mesin tipe trunk piston, connecting rod terhubung ke piston melalui...", o: ["Piston rod", "Crosshead", "Gudgeon pin", "Crankpin"], a: 2 },
                ]
            },
        ]
    },
    en: {
        title: "Initial Assessment Test",
        button_show: "Show All Answers",
        button_hide: "Hide All Answers",
        back_to_module: "Back to Module",
        topics: [
            {
                title: "1.4.1.1.1 Heat-Engine Cycle",
                questions: [
                    { q: "What is the main purpose of a heat-engine cycle?", o: ["To convert mechanical work into heat", "To convert heat energy into mechanical work", "To cool the engine", "To expel exhaust gases"], a: 1 },
                    { q: "Which cycle is the basis for gasoline engines with constant volume combustion?", o: ["Diesel Cycle", "Joule Cycle", "Otto Cycle", "Dual Cycle"], a: 2 },
                    { q: "Why are diesel engines generally more efficient than gasoline engines?", o: ["Because they use more expensive fuel", "Because they have a higher compression ratio", "Because they run at higher speeds", "Because they are smaller in size"], a: 1 },
                    { q: "In the efficiency formula η = W / Q1, what does 'W' represent?", o: ["Waste heat", "Total heat input", "Mechanical work produced", "Engine temperature"], a: 2 },
                    { q: "What processes are generally included in one heat-engine cycle?", o: ["Only compression and expansion", "Compression, heat addition, expansion, heat rejection", "Fuel intake and gas exhaust", "Cooling and lubrication"], a: 1 },
                    { q: "What is the 'working fluid' in the context of a heat engine?", o: ["The engine's lubricating oil", "The engine's cooling water", "The substance that absorbs heat and performs work", "The fuel before it is burned"], a: 2 },
                    { q: "A practical (real) cycle is always less efficient than an ideal cycle. Why?", o: ["Due to friction and heat losses", "Because the ideal model is incorrect", "Because the fuel is not perfect", "Because the engine gets too hot"], a: 0 },
                    { q: "In the Diesel cycle, under what condition is heat added (combustion occurs)?", o: ["Constant volume", "Constant temperature", "Constant pressure", "Constant entropy"], a: 2 },
                    { q: "What is the typical thermal efficiency for a Diesel cycle engine?", o: ["10-20%", "25-30%", "35-45%", "50-60%"], a: 2 },
                    { q: "If the heat input (Q1) is 1000 kJ and the waste heat (Q2) is 600 kJ, what is the work (W) produced?", o: ["1600 kJ", "600 kJ", "1000 kJ", "400 kJ"], a: 3 },
                ]
            },
            {
                title: "1.4.1.1.2 Ideal Gas Cycle",
                questions: [
                    { q: "The Joule (Brayton) cycle is the theoretical model for what type of engine?", o: ["Diesel Engine", "Gasoline Engine", "Gas Turbine", "Steam Engine"], a: 2 },
                    { q: "Process 1→2 in the P-V diagram of an ideal Diesel cycle is...", o: ["Isobaric heat addition", "Adiabatic expansion", "Adiabatic compression", "Isochoric heat rejection"], a: 2 },
                    { q: "What is the 'cut-off ratio' (ρ) in the Diesel cycle?", o: ["Compression ratio", "Ratio of volume after and before combustion (V3/V2)", "Specific heat ratio", "Efficiency ratio"], a: 1 },
                    { q: "What is the purpose of 'valve overlap' in a valve timing diagram?", o: ["To save fuel", "To increase compression pressure", "To help purge exhaust gases (scavenging)", "To cool the valves"], a: 2 },
                    { q: "A 'double-acting' engine means...", o: ["It has two cylinders", "The working fluid acts on both sides of the piston", "It uses two types of fuel", "It has two crankshafts"], a: 1 },
                    { q: "The Dual Cycle is the most accurate model for which type of engine?", o: ["Low-speed diesel engines", "Modern high-speed diesel engines", "Old gasoline engines", "Steam turbines"], a: 1 },
                    { q: "In the Otto cycle, heat addition and rejection occur at...", o: ["Constant pressure", "Constant volume", "Constant temperature", "Varying pressure and volume"], a: 1 },
                    { q: "What does 'γ' (gamma) represent in the thermal efficiency formulas?", o: ["Compression ratio", "Cut-off ratio", "Specific heat ratio (Cp/Cv)", "Gas constant"], a: 2 },
                    { q: "When does the exhaust valve open (EVO) in a 4-stroke engine?", o: ["Exactly at Bottom Dead Center (BDC)", "Before Bottom Dead Center (BDC)", "After Top Dead Center (TDC)", "Exactly at Top Dead Center (TDC)"], a: 1 },
                    { q: "Which engines are almost all 'single-acting' today?", o: ["Steam engines", "Large compressors", "Almost all modern internal combustion engines", "Hydraulic pumps"], a: 2 },
                ]
            },
            {
                title: "1.4.1.1.3 Atomization & Combustion",
                questions: [
                    { q: "What is the process of fuel atomization?", o: ["Heating the fuel", "Mixing fuel with oil", "Breaking fuel into fine particles", "Filtering the fuel"], a: 2 },
                    { q: "The first stage in the diesel combustion process is...", o: ["Rapid Combustion", "Ignition Delay", "Controlled Combustion", "After Burning"], a: 1 },
                    { q: "What factor GREATLY affects the quality of atomization?", o: ["The color of the fuel", "Injection pressure", "Outside air temperature", "The ship's speed"], a: 1 },
                    { q: "What is the function of air 'swirl' inside the cylinder?", o: ["To cool the cylinder", "To help mix fuel with air", "To reduce piston friction", "To increase pressure"], a: 1 },
                    { q: "Which chemical element in fuel has the highest calorific value?", o: ["Carbon (C)", "Sulphur (S)", "Oxygen (O)", "Hydrogen (H)"], a: 3 },
                    { q: "Why are the elements Vanadium (V) and Sodium (Na) undesirable in fuel?", o: ["They reduce the calorific value", "They cause high-temperature corrosion", "They clog filters", "They increase smoke emissions"], a: 1 },
                    { q: "What happens if an injector nozzle is clogged?", o: ["The engine becomes more efficient", "Poor atomization and incomplete combustion", "Compression pressure increases", "Fuel will not enter at all"], a: 1 },
                    { q: "What is a common injection pressure in modern diesel fuel systems?", o: ["10-50 bar", "50-100 bar", "150-2000 bar", "Above 3000 bar"], a: 2 },
                    { q: "The combustion stage where most of the power is generated in a controlled manner is...", o: ["Ignition Delay", "Rapid Combustion", "Controlled Combustion", "After Burning"], a: 2 },
                    { q: "Calorific Value is a measure of...", o: ["Fuel viscosity", "Fuel flash point", "The heat released during combustion", "Fuel density"], a: 2 },
                ]
            },
            {
                title: "1.4.1.1.4 Engine Types",
                questions: [
                    { q: "A marine diesel engine operating at 60-150 RPM is classified as...", o: ["High Speed", "Medium Speed", "Low Speed", "Super High Speed"], a: 2 },
                    { q: "A 2-stroke engine with a crosshead is typically used for what?", o: ["Emergency generator", "Main propulsion of large ships", "Cargo pumps", "Small pleasure boats"], a: 1 },
                    { q: "What is the main advantage of a 'V'-type engine over an 'in-line' type?", o: ["Easier to maintain", "More fuel-efficient", "More compact and better power-to-weight ratio", "Quieter operation"], a: 2 },
                    { q: "A medium-speed engine used for main propulsion usually requires an additional component, which is...", o: ["A supercharger", "An intercooler", "A speed-reduction gearbox", "A larger flywheel"], a: 2 },
                    { q: "MAN B&W and Wärtsilä (Sulzer) are famous manufacturers of what type of engines?", o: ["High Speed", "Medium Speed", "Low Speed", "All types"], a: 2 },
                    { q: "An auxiliary engine on a ship is most often used to...", o: ["Turn the propeller", "Drive an electrical generator", "Help the main engine start", "Serve as backup propulsion"], a: 1 },
                    { q: "The 'trunk piston' construction is commonly found in...", o: ["Low-speed 2-stroke engines", "Medium and High-speed 4-stroke engines", "Gas turbines", "Steam engines"], a: 1 },
                    { q: "What is a characteristic of a 'Dual Fuel' engine?", o: ["It has two lubrication systems", "It can operate on gas and liquid fuel", "It has two crankshafts", "It can rotate in two directions"], a: 1 },
                    { q: "A large-bore engine almost always has which components?", o: ["Spark plugs", "A carburetor", "A piston rod and crosshead", "A timing belt"], a: 2 },
                    { q: "A High Speed Engine has a speed range of...", o: ["Below 300 RPM", "300-1000 RPM", "1000-5000 RPM", "Above 5000 RPM"], a: 2 },
                ]
            },
            {
                title: "1.4.1.1.5 Engine Principles",
                questions: [
                    { q: "How many crankshaft revolutions are required for one power cycle in a 4-stroke engine?", o: ["One revolution (360°)", "Two revolutions (720°)", "Four revolutions (1440°)", "Half a revolution (180°)"], a: 1 },
                    { q: "What is drawn into the cylinder during the intake stroke of a diesel engine?", o: ["A mixture of air and fuel", "Only fuel", "Only air", "Residual exhaust gas"], a: 2 },
                    { q: "How does fuel ignition occur in a diesel engine?", o: ["By a spark plug", "By an external flame", "It self-ignites due to high temperature and pressure from compression", "By injecting hot fuel"], a: 2 },
                    { q: "The main purpose of supercharging is to...", o: ["Cool the engine", "Reduce engine noise", "Increase the mass of air entering the cylinder", "Filter the intake air"], a: 2 },
                    { q: "The largest energy distribution from fuel in an efficient modern diesel engine becomes...", o: ["Heat to cooling media", "Energy in exhaust gas", "Useful work (output)", "Lost to friction"], a: 2 },
                    { q: "How many crankshaft revolutions are required for one power cycle in a 2-stroke engine?", o: ["One revolution (360°)", "Two revolutions (720°)", "Half a revolution (180°)", "Depends on the speed"], a: 0 },
                    { q: "Why must fuel injection pressure be very high?", o: ["To prevent the fuel from freezing", "To ensure fine atomization and good penetration", "To push the piston harder", "To match the compression pressure"], a: 1 },
                    { q: "Mechanical Efficiency is the ratio of...", o: ["Indicated Power to Brake Power", "Brake Power to Indicated Power", "Fuel consumption to power", "Heat input to work output"], a: 1 },
                    { q: "In a 2-stroke engine, the process of fresh air entering and exhaust gas exiting at nearly the same time is called...", o: ["Compression", "Expansion", "Scavenging", "Injection"], a: 2 },
                    { q: "According to the ideal gas law (PV=mRT), if volume (V) is decreased during compression, what happens to pressure (P) and temperature (T)?", o: ["They both decrease", "P increases, T decreases", "P decreases, T increases", "They both increase"], a: 3 },
                ]
            },
            {
                title: "1.4.1.1.6.a Details of Large-Bore 2-Stroke Engines",
                questions: [
                    { q: "What is the main function of a crosshead in a large-bore 2-stroke engine?", o: ["To connect the piston directly to the crankshaft", "To absorb side thrust from the connecting rod", "To open and close the scavenge ports", "To cool the piston"], a: 1 },
                    { q: "Scavenge air enters the cylinder through...", o: ["Inlet valves in the cylinder head", "Holes in the piston crown", "Scavenging ports in the lower part of the liner", "The turbocharger directly"], a: 2 },
                    { q: "Where is the exhaust valve located in a modern low-speed 2-stroke engine?", o: ["On the side of the engine block", "At the bottom of the cylinder liner", "In the center of the cylinder head", "Attached to the piston"], a: 2 },
                    { q: "Which component prevents oil leakage from the crankcase into the scavenge space?", o: ["Piston rings", "Piston rod gland box (stuffing box)", "Crankcase relief valve", "Main bearings"], a: 1 },
                    { q: "Why is the crankcase separated from the cylinders in a large-bore 2-stroke engine?", o: ["To make assembly easier", "To reduce engine weight", "To prevent contamination of the lube oil by combustion products", "To allow for a shorter piston"], a: 2 },
                    { q: "What material is typically used for a piston crown due to its need to withstand high heat?", o: ["Aluminum", "Cast iron", "Heat-resistant steel alloy", "White metal"], a: 2 },
                    { q: "What is the purpose of a cylinder relief valve?", o: ["To regulate compression pressure", "To expel exhaust gases", "To prevent dangerously high pressure in the cylinder", "To admit starting air"], a: 2 },
                    { q: "How is cooling oil delivered to the piston?", o: ["Through drillings in the crankshaft and connecting rod", "Sprayed from below by a nozzle", "Mixed with the fuel", "Via telescopic pipes or a swinging arm mechanism"], a: 3 },
                    { q: "The vertical structure connecting the bedplate to the cylinder block is called the...", o: ["A-Frame", "Cylinder Head", "Guides", "Diaphragm"], a: 0 },
                    { q: "The main advantage of a low-speed 2-stroke engine is...", o: ["Very high rotational speed", "A very compact size", "High torque at low RPM", "Easier maintenance"], a: 2 },
                ]
            },
            {
                title: "1.4.1.1.6.b Medium & High-Speed 4-Stroke Engines",
                questions: [
                    { q: "What type of piston is used in medium-speed 4-stroke engines that also absorbs side thrust?", o: ["Crosshead piston", "Trunk piston", "Composite piston", "Double-acting piston"], a: 1 },
                    { q: "What is the common arrangement of inlet and exhaust valves in a modern 4-stroke cylinder head?", o: ["1 inlet, 1 exhaust", "2 inlet, 1 exhaust", "1 inlet, 2 exhaust", "2 inlet, 2 exhaust"], a: 3 },
                    { q: "Why do medium-speed engines often require a gearbox for main propulsion?", o: ["To increase the engine speed", "To reduce the engine speed to one suitable for the propeller", "To reverse the direction of rotation", "To cool the engine"], a: 1 },
                    { q: "The main advantage of a 'V'-type engine over an 'in-line' type is...", o: ["Quieter operation", "Easier maintenance", "Better power-to-weight ratio and more compact", "Uses less fuel"], a: 2 },
                    { q: "What is the most common application for high-speed diesel engines on ships?", o: ["Main propulsion for tankers", "Driving large cargo pumps", "Driving electrical generators", "Driving bow thrusters"], a: 2 },
                    { q: "Which starting method is NOT typically used for auxiliary engines?", o: ["Pneumatic (Air)", "Electric", "Hydraulic", "Manual hand-cranking"], a: 3 },
                    { q: "What is the primary function of a governor?", o: ["To control the fuel injection timing", "To maintain a constant engine speed under changing load", "To increase lubrication pressure", "To open the exhaust valves"], a: 1 },
                    { q: "How are pistons in medium-speed 4-stroke engines typically cooled?", o: ["By water circulating through them", "By scavenge air", "By a spray of lubricating oil from underneath", "They do not require special cooling"], a: 2 },
                    { q: "A replaceable cylinder liner that is directly surrounded by cooling water is called a...", o: ["Dry liner", "Monobloc liner", "Wet liner", "Integrated liner"], a: 2 },
                    { q: "In a trunk piston engine, the connecting rod is attached to the piston via a...", o: ["Piston rod", "Crosshead", "Gudgeon pin", "Crankpin"], a: 2 },
                ]
            },
        ]
    }
};

type Language = "id" | "en";

const AssessmentPage = () => {
    const [lang, setLang] = useState<Language>("id");
    const [showAnswers, setShowAnswers] = useState(false);
    const t = quizData[lang];

    const toggleLanguage = () => setLang(lang === "id" ? "en" : "id");

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col p-4 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto w-full flex-grow">
                <div className="flex items-center justify-between mb-4">
                     <Button asChild variant="outline" size="sm">
                        <Link to="/marine-engineering">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            {t.back_to_module}
                        </Link>
                    </Button>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">
                        {t.title}
                    </h1>
                    <Button onClick={toggleLanguage} variant="secondary" size="sm">
                        {lang === 'id' ? 'EN' : 'ID'}
                    </Button>
                </div>
                <div className="text-center mb-6">
                    <Button onClick={() => setShowAnswers(!showAnswers)}>
                        <Lightbulb className="w-4 h-4 mr-2" />
                        {showAnswers ? t.button_hide : t.button_show}
                    </Button>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {t.topics.map((topic, topicIndex) => (
                        <AccordionItem value={`item-${topicIndex}`} key={topicIndex} className="bg-white rounded-lg shadow-sm border">
                            <AccordionTrigger className="p-4 text-lg font-semibold text-blue-800 hover:no-underline">
                                {topic.title}
                            </AccordionTrigger>
                            <AccordionContent className="p-4 pt-0">
                                <div className="space-y-6">
                                    {topic.questions.map((q, qIndex) => (
                                        <div key={qIndex} className="border-t pt-4">
                                            <p className="font-medium text-gray-700 mb-3">{qIndex + 1}. {q.q}</p>
                                            <div className="space-y-2">
                                                {q.o.map((option, optIndex) => {
                                                    const isCorrect = q.a === optIndex;
                                                    return (
                                                        <div
                                                            key={optIndex}
                                                            className={cn(
                                                                "p-2 border rounded-md text-sm",
                                                                showAnswers && isCorrect && "bg-green-100 border-green-300 text-green-800 font-semibold",
                                                                showAnswers && !isCorrect && "text-gray-500"
                                                            )}
                                                        >
                                                            {String.fromCharCode(65 + optIndex)}. {option}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
            <Footer />
        </div>
    );
};

export default AssessmentPage;