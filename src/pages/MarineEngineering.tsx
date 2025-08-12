import { useState, FC, ReactNode } from "react";
import { Star, CheckCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const translations = {
  id: {
    header: {
      title: "Mesin Penggerak Utama",
      school: "Marine Engineering - SMKN 9 Pontianak",
      competence: "Tingkat Kompetensi",
      level: "Operasional",
    },
    nav: {
      overview: "Overview",
      topics: "Materi",
      learning: "Tujuan Pembelajaran",
      references: "Referensi",
    },
    overview: {
      function: "Fungsi",
      function_desc: "Teknik Mesin Kapal Tingkat Operasional",
      function_comp: "Kompetensi: Mengoperasikan Mesin Utama dan Bantu serta Sistem Kontrol Terkait",
      topic_focus: "Fokus Topik",
      topic_focus_desc: "Konstruksi dasar dan prinsip operasi sistem permesinan",
      topic_focus_engine: "(Mesin Diesel Kapal)",
    },
    topics: {
      title: "Unit & Sub-topik",
      unit: "1.4.1.1 Mesin Diesel Kapal",
      items: {
        heat_cycle: {
          title: "1.4.1.1.1 Siklus mesin kalor",
          def_title: "Definisi Siklus Mesin Kalor",
          def_desc: "Siklus mesin kalor adalah serangkaian proses termodinamika yang mengubah energi panas menjadi kerja mekanik secara berulang.",
          otto_title: "🔥 Siklus Otto (Bensin)",
          otto_points: ["• Pembakaran volume konstan", "• Rasio kompresi 8:1 - 12:1", "• Efisiensi 25-30%"],
          diesel_title: "⚡ Siklus Diesel",
          diesel_points: ["• Pembakaran tekanan konstan", "• Rasio kompresi 14:1 - 23:1", "• Efisiensi 35-45%"],
          important: "Penting: Mesin diesel lebih efisien karena rasio kompresi yang lebih tinggi dan pembakaran yang lebih terkontrol.",
          details: {
            title: "Prinsip Dasar Siklus Mesin Kalor (Penjelasan Sederhana)",
            concepts: [
                {
                    title: "Apa itu Siklus Mesin Kalor?",
                    desc: "Bayangkan sebuah resep yang diulang terus-menerus. Siklus mesin kalor adalah serangkaian langkah (proses termodinamika) yang terjadi berurutan dan berulang untuk mengubah energi panas (dari bahan bakar) menjadi energi gerak (kerja mekanik)."
                },
                {
                    title: "Siklus Ideal vs. Siklus Nyata",
                    desc: "Untuk memahami mesin, kita menggunakan 'siklus ideal' sebagai model sempurna. Mesin di dunia nyata ('siklus praktis') tidak pernah sesempurna model ini karena ada faktor seperti gesekan dan kehilangan panas, namun model ideal ini sangat penting sebagai dasar perancangan."
                },
                {
                    title: "Langkah-Langkah Utama dalam Siklus",
                    desc: "Sebuah siklus biasanya terdiri dari empat proses dasar: 1. Kompresi (pemampatan), 2. Pemasukan Panas (pembakaran), 3. Ekspansi (langkah tenaga), dan 4. Pembuangan Panas (pembuangan gas sisa). Proses ini bisa terjadi pada volume atau tekanan yang konstan."
                },
                {
                    title: "Fluida Kerja: Sang Pembawa Energi",
                    desc: "Semua proses ini terjadi pada 'fluida kerja'. Pada mesin diesel, ini adalah udara yang dimampatkan, kemudian campuran udara dan bahan bakar yang terbakar. Fluida inilah yang menyerap panas dan mendorong piston untuk menghasilkan tenaga."
                },
                {
                    title: "Tujuan Utama: Efisiensi Maksimal",
                    desc: "Fungsi utama dari siklus ini adalah untuk menghasilkan kerja (tenaga) yang bermanfaat semaksimal mungkin dari setiap tetes bahan bakar yang digunakan. Semakin efisien siklusnya, semakin sedikit bahan bakar yang terbuang."
                }
            ],
            formula_title: "Memahami Efisiensi dengan Rumus",
            formula_intro: "Efisiensi (dilambangkan dengan η) adalah kunci untuk mengukur performa mesin. Rumus ini membantu kita memahami seberapa banyak energi panas yang berhasil diubah menjadi kerja.",
            work_formula: "W = Q1 - Q2",
            work_formula_desc: "Kerja (W) adalah energi panas yang masuk (Q1) dikurangi energi panas yang terbuang (Q2). Ini adalah energi yang benar-benar menjadi tenaga.",
            efficiency_formula: "Efisiensi (η) = W / Q1",
            efficiency_formula_desc: "Efisiensi adalah rasio antara kerja yang dihasilkan (W) dan total energi panas yang dimasukkan (Q1). Nilainya selalu kurang dari 100%.",
            application_note: "Dengan memahami prinsip ini, kita dapat menganalisis mengapa mesin diesel memiliki efisiensi yang lebih tinggi dibandingkan mesin bensin."
          }
        },
        gas_cycle: {
          title: "1.4.1.1.2 Siklus gas ideal",
          def_title: "Definisi Siklus Gas Ideal",
          def_desc: "Siklus gas ideal adalah siklus termodinamika yang menggunakan gas sempurna (ideal) sebagai fluida kerjanya. Ini adalah model teoretis yang menyederhanakan perilaku mesin nyata untuk analisis.",
          cycles_intro: "Berikut adalah beberapa siklus gas ideal utama dan mesin praktis yang dimodelkannya:",
          cycle_types: [
            { name: "Siklus Otto", pv_diagram_desc: "Proses: Kompresi adiabatik, penambahan panas isokhorik (volume konstan), ekspansi adiabatik, pembuangan panas isokhorik.", engine_type: "Mesin Praktis: Mesin bensin (motor bakar torak) dengan pengapian busi.", max_vals: "Maksimum: ~60 bar & ~2500°C." },
            { name: "Siklus Diesel", pv_diagram_desc: "Proses: Kompresi adiabatik, penambahan panas isobarik (tekanan konstan), ekspansi adiabatik, pembuangan panas isokhorik.", engine_type: "Mesin Praktis: Mesin diesel (motor bakar torak) dengan pengapian kompresi.", max_vals: "Maksimum: ~120 bar & ~2000°C." },
            { name: "Siklus Ganda (Dual)", pv_diagram_desc: "Proses: Kombinasi Otto & Diesel. Penambahan panas terjadi sebagian pada volume konstan dan sebagian pada tekanan konstan.", engine_type: "Mesin Praktis: Model akurat untuk mesin diesel modern berkecepatan tinggi.", max_vals: "Maksimum: ~150 bar & ~2200°C." },
            { name: "Siklus Joule (Brayton)", pv_diagram_desc: "Proses: Kompresi adiabatik, penambahan panas isobarik, ekspansi adiabatik, pembuangan panas isobarik.", engine_type: "Mesin Praktis: Turbin gas, mesin jet.", max_vals: "Maksimum: ~30 bar & ~1400°C." }
          ],
          diesel_focus_title: "Fokus pada Siklus Diesel: Diagram P-V & Efisiensi",
          pv_diagram_title: "📊 Diagram P-V (Tekanan-Volume) untuk Siklus Diesel Ideal",
          pv_steps: [
            { title: "1→2: Kompresi Adiabatik", desc: "Udara dikompresi, menaikkan tekanan dan suhu." },
            { title: "2→3: Penambahan Panas Isobarik", desc: "Bahan bakar diinjeksikan dan terbakar pada tekanan konstan." },
            { title: "3→4: Ekspansi Adiabatik", desc: "Gas panas berekspansi, mendorong piston (langkah kerja)." },
            { title: "4→1: Pembuangan Panas Isokhorik", desc: "Panas dibuang pada volume konstan." }
          ],
          efficiency_title: "🔢 Rumus Efisiensi Termal Siklus Diesel",
          efficiency_formula: "η = 1 - (1/r^(γ-1)) * [(ρ^γ - 1)/(γ(ρ - 1))]",
          efficiency_vars: [
            "η = Efisiensi termal",
            "r = Rasio kompresi (V1/V2)",
            "ρ = Rasio cut-off (V3/V2)",
            "γ = Rasio panas spesifik (Cp/Cv)"
          ],
          acting_title: "Single-Acting vs. Double-Acting",
          acting_desc: "Istilah ini berlaku untuk mesin torak (reciprocating):",
          single_acting: "<strong>Single-Acting (Kerja Tunggal):</strong> Fluida kerja hanya bekerja pada satu sisi piston. Hampir semua mesin modern adalah single-acting.",
          double_acting: "<strong>Double-Acting (Kerja Ganda):</strong> Fluida kerja bekerja secara bergantian pada kedua sisi piston, menghasilkan langkah kerja pada setiap gerakan. Umumnya ditemukan pada mesin uap atau kompresor besar.",
          timing_diagram_title: "Diagram Waktu Katup (Contoh Diesel 4-Tak)",
          timing_diagram_intro: "Diagram ini menunjukkan sudut engkol (crank angle) saat katup membuka dan menutup untuk mengoptimalkan kinerja mesin.",
          timing_events: [
            { event: "Katup Hisap Buka (IVO)", angle: "10-20° Sebelum TMA" },
            { event: "Katup Hisap Tutup (IVC)", angle: "30-40° Setelah TMB" },
            { event: "Injeksi Bahan Bakar Mulai", angle: "5-15° Sebelum TMA" },
            { event: "Katup Buang Buka (EVO)", angle: "40-50° Sebelum TMB" },
            { event: "Katup Buang Tutup (EVC)", angle: "10-20° Setelah TMA" }
          ],
          timing_note: "Catatan: Adanya 'valve overlap' (katup hisap dan buang terbuka bersamaan di sekitar TMA) membantu membersihkan sisa gas buang (scavenging)."
        },
        combustion: {
            title: "1.4.1.1.3 Atomisasi & pembakaran bahan bakar diesel",
            def_title: "Atomisasi & Pembakaran Bahan Bakar",
            def_desc: "Proses pemecahan bahan bakar menjadi partikel-partikel kecil untuk pembakaran yang optimal.",
            atomization_process: "💧 Proses Atomisasi",
            atomization_steps: [
                { title: "Injeksi", desc: "Tekanan tinggi<br>150-2000 bar" },
                { title: "Atomisasi", desc: "Partikel 10-50 μm<br>Spray cone" },
                { title: "Pencampuran", desc: "Dengan udara panas<br>600-800°C" },
            ],
            combustion_stages: "🔥 Tahapan Pembakaran",
            stages: [
                { id: "1", title: "Ignition Delay:", desc: "Persiapan pembakaran (0.5-1.5 ms)" },
                { id: "2", title: "Rapid Combustion:", desc: "Pembakaran cepat (1-2 ms)" },
                { id: "3", title: "Controlled Combustion:", desc: "Pembakaran terkontrol (2-4 ms)" },
                { id: "4", title: "After Burning:", desc: "Pembakaran lanjutan (1-2 ms)" },
            ],
            factors_title: "⚙️ Faktor yang Mempengaruhi",
            factors_list1: ["• Tekanan injeksi bahan bakar", "• Temperatur udara kompresi", "• Kualitas atomisasi (ukuran droplet)"],
            factors_list2: ["• Timing injeksi", "• Turbulensi udara dalam silinder", "• Cetane number bahan bakar"],
            application: "Aplikasi Marine: Mesin kapal menggunakan Heavy Fuel Oil (HFO) yang memerlukan pemanasan dan atomisasi khusus untuk pembakaran optimal.",
            details: {
                process_title: "Proses Kimia & Energi Pembakaran",
                process_desc: "Pembakaran adalah reaksi kimia antara bahan bakar (hidrokarbon) dan oksigen dari udara. Reaksi ini melepaskan energi panas yang kemudian digunakan untuk melakukan kerja termodinamika.",
                cv_title: "Nilai Kalor (Calorific Value - CV)",
                cv_desc: "Panas yang dilepaskan saat satu unit zat terbakar. Untuk bahan bakar padat/cair, satuannya per massa (kJ/kg); untuk gas, per volume (kJ/m³).",
                composition_title: "Komposisi & Sifat Bahan Bakar Kapal",
                combustibles_title: "Unsur Mudah Terbakar Utama & Nilai Kalornya",
                combustibles: [
                    "Karbon (C): ~33.800 kJ/kg",
                    "Hidrogen (H): ~144.000 kJ/kg",
                    "Belerang (S): ~9.300 kJ/kg"
                ],
                undesirables_title: "Unsur yang Tidak Diinginkan",
                undesirables: [
                    "<strong>Belerang (S):</strong> Meskipun mudah terbakar, ia menghasilkan emisi SOx dan dapat membentuk asam korosif.",
                    "<strong>Natrium (Na) & Vanadium (V):</strong> Membentuk senyawa korosif pada suhu tinggi, menyebabkan 'korosi panas' pada komponen mesin."
                ],
                fuel_properties_title: "Sifat Khas Bahan Bakar & Udara",
                fuel_properties: [
                    "Komposisi Udara: ~21% Oksigen, ~79% Nitrogen (berdasarkan volume).",
                    "Nilai Kalor Khas Marine Diesel: ~42.700 kJ/kg."
                ],
                injector_title: "Detail Nozel Injektor Bahan Bakar",
                atomization_swirl_title: "Atomisasi, Swirl, dan Penetrasi",
                atomization_swirl_desc: "<strong>Atomisasi:</strong> Nozel injektor memaksa bahan bakar melalui lubang-lubang kecil bertekanan tinggi, memecahnya menjadi kabut halus. Ini meningkatkan luas permukaan untuk pencampuran dan penguapan yang cepat.<br/><br/><strong>Swirl & Penetrasi:</strong> 'Swirl' (pusaran) udara di dalam silinder membantu mencampur kabut bahan bakar secara merata. 'Penetrasi' adalah jarak semprotan bahan bakar. Keseimbangan yang tepat memastikan bahan bakar mencapai semua oksigen tanpa mengenai dinding silinder.",
                injector_care_title: "Perawatan Injektor",
                injector_care_desc: "Lubang nozel sangat presisi dan harus selalu bersih. Penyumbatan atau kerusakan menyebabkan atomisasi buruk, pembakaran tidak sempurna, deposit karbon, dan kerusakan mesin."
            }
        },
        engine_types: {
            title: "1.4.1.1.4 Jenis-jenis mesin",
            def_title: "Klasifikasi Mesin Diesel Kapal",
            def_desc: "Mesin diesel kapal diklasifikasikan berdasarkan kecepatan, ukuran, dan aplikasinya.",
            by_speed: "🚢 Berdasarkan Kecepatan",
            speeds: [
                { title: "Low Speed", rpm: "60-150 RPM", use: "Main Engine", type: "2-stroke", bore: "Bore: 260-980mm" },
                { title: "Medium Speed", rpm: "300-1000 RPM", use: "Main/Auxiliary", type: "4-stroke", bore: "Bore: 120-480mm" },
                { title: "High Speed", rpm: "1000-5000 RPM", use: "Auxiliary Engine", type: "4-stroke", bore: "Bore: 80-200mm" },
            ],
            by_app: "⚙️ Berdasarkan Aplikasi",
            apps: {
                main: { title: "Main Engine", points: ["• Propulsi utama kapal", "• Direct drive ke propeller", "• Power: 1000-100,000 HP", "• Crosshead atau Trunk piston"] },
                aux: { title: "Auxiliary Engine", points: ["• Generator listrik", "• Emergency power", "• Power: 100-5000 HP", "• Trunk piston design"] },
                dual: { title: "Dual Fuel Engine", points: ["• Gas + Marine Gas Oil", "• Eco-friendly operation", "• Lower emissions", "• LNG carriers"] },
                hybrid: { title: "Hybrid Engine", points: ["• Diesel + Electric motor", "• Battery backup", "• Fuel efficiency", "• Port operations"] },
            },
            manufacturers: "🏭 Manufacturer Populer",
            brands: [
                { name: "MAN B&W", type: "Low Speed" },
                { name: "Wärtsilä", type: "Medium Speed" },
                { name: "Caterpillar", type: "High Speed" },
                { name: "Mitsubishi", type: "All Types" },
            ],
            trend: "Trend Modern: Mesin diesel kapal modern menggunakan teknologi common rail, electronic control, dan sistem SCR untuk mengurangi emisi NOx dan SOx.",
            details: {
                title: "Wawasan Klasifikasi dan Konstruksi Rinci",
                intro: "Mesin diesel kapal secara umum dikategorikan berdasarkan diameter silinder (bore) dan kecepatan putarannya, yang menentukan konstruksi dan aplikasinya:",
                points: [
                    {
                        title: "Mesin Bore Besar vs. Mesin Kecil",
                        desc: "Mesin <strong>bore besar</strong> (umumnya kecepatan rendah) dilengkapi dengan <strong>batang torak (piston rod) dan kepala silang (crosshead)</strong>. Sebaliknya, mesin diesel yang lebih kecil (kecepatan menengah/tinggi) menggunakan <strong>piston jenis trunk (trunk piston)</strong> dan <strong>pena torak (gudgeon pin)</strong>."
                    },
                    {
                        title: "Aplikasi Berdasarkan Kecepatan",
                        desc: "Mesin <strong>kecepatan rendah</strong> hampir selalu terhubung langsung ke baling-baling untuk propulsi utama. Mesin <strong>kecepatan menengah dan tinggi</strong> sering digunakan sebagai penggerak langsung untuk generator listrik. Mesin kecepatan menengah (dan terkadang kecepatan tinggi) juga digunakan untuk propulsi utama, tetapi melalui <strong>gearbox pengurang kecepatan</strong>."
                    }
                ]
            }
        },
        principles: {
            title: "1.4.1.1.5 Prinsip-prinsip mesin",
            def_title: "Prinsip Kerja Mesin Diesel & Bensin",
            def_desc: "Prinsip kerja mesin torak diklasifikasikan menjadi siklus 2-tak dan 4-tak, dengan perbedaan kunci antara mesin diesel dan bensin.",
            four_stroke_title: "⚙️ Siklus Mesin 4-Tak (Empat Langkah)",
            four_stroke_steps: [
                { title: "1. Langkah Hisap", desc: "Piston turun, katup hisap terbuka. <strong>Diesel:</strong> Hanya udara masuk. <strong>Bensin:</strong> Campuran udara-bensin masuk." },
                { title: "2. Langkah Kompresi", desc: "Piston naik, katup tertutup, memampatkan isi silinder dan menaikkan suhunya." },
                { title: "3. Langkah Kerja", desc: "<strong>Diesel:</strong> Bahan bakar diinjeksikan ke udara panas & terbakar sendiri. <strong>Bensin:</strong> Busi menyalakan campuran udara-bensin. Ledakan mendorong piston turun." },
                { title: "4. Langkah Buang", desc: "Piston naik, katup buang terbuka, mendorong gas sisa keluar." }
            ],
            four_stroke_note: "Satu siklus kerja memerlukan dua putaran poros engkol (720°).",
            two_stroke_title: "⚙️ Siklus Mesin 2-Tak (Dua Langkah)",
            two_stroke_steps: [
                { title: "1. Langkah Naik (Kompresi)", desc: "Piston naik, memampatkan udara di atasnya sambil menarik campuran baru ke dalam crankcase di bawahnya." },
                { title: "2. Langkah Turun (Kerja & Bilas)", desc: "Pembakaran mendorong piston turun. Gerakan ini membuka port buang, lalu port bilas, memungkinkan campuran baru masuk dan mendorong gas sisa keluar (scavenging)." }
            ],
            two_stroke_note: "Satu siklus kerja memerlukan satu putaran poros engkol (360°).",
            details: {
                indicator_title: "Diagram Indikator & Pengukuran Tekanan",
                indicator_desc: "Diagram indikator menunjukkan hubungan tekanan dan volume di dalam silinder mesin. Meskipun tidak dapat digambar di sini, diagram ini penting untuk menganalisis kinerja mesin.",
                indicator_problems: "<strong>Masalah Pengambilan Diagram Indikator:</strong> Sulit didapatkan dari mesin kecepatan tinggi karena perubahan tekanan yang sangat cepat. Untuk mesin kecepatan rendah dan menengah, lebih mudah namun tetap memerlukan peralatan khusus.",
                peak_pressure: "<strong>Pengukuran Tekanan Puncak:</strong> Tekanan puncak sering diukur untuk memberikan indikasi daya dan kinerja mesin.",
                power_calc_title: "Perhitungan Daya Mesin Diesel",
                power_formula_intro: "Daya mesin diesel dapat dihitung menggunakan Mean Effective Pressure (m.e.p.) dan dimensi mesin:",
                power_formula: "Daya Indikasi (kW) = (m.e.p. × L × A × N × n) / (2 × 60 × 1000) untuk 4-tak, atau (m.e.p. × L × A × N × n) / (60 × 1000) untuk 2-tak",
                power_vars: [
                    "m.e.p. = Mean Effective Pressure (kPa)",
                    "L = Panjang langkah (meter)",
                    "A = Luas area piston (m²)",
                    "N = Jumlah silinder",
                    "n = RPM (putaran per menit)"
                ],
                compression_pressure_title: "Tekanan Kompresi & Maksimum Khas",
                compression_pressure_table: [
                    { type: "Low-Speed Engine", compression: "~100-120 bar", max_pressure: "~150-180 bar" },
                    { type: "Medium-Speed Engine", compression: "~120-140 bar", max_pressure: "~180-220 bar" },
                    { type: "High-Speed Engine", compression: "~140-160 bar", max_pressure: "~200-250 bar" }
                ],
                supercharging_title: "Supercharging (Pengisian Super)",
                supercharging_reason: "<strong>Alasan Supercharging:</strong> Untuk meningkatkan jumlah udara yang masuk ke silinder, sehingga lebih banyak bahan bakar dapat dibakar dan menghasilkan daya yang lebih tinggi dari ukuran mesin yang sama. Ini meningkatkan efisiensi dan daya spesifik.",
                supercharge_pressures: "<strong>Tekanan Supercharge Khas:</strong> Umumnya 1.5 - 4.0 bar di atas tekanan atmosfer.",
                supercharging_system: "<strong>Sistem Supercharging:</strong> Biasanya menggunakan turbocharger, yang terdiri dari turbin yang digerakkan oleh gas buang dan kompresor yang mengkompresi udara masuk. Udara terkompresi kemudian didinginkan oleh intercooler sebelum masuk ke silinder.",
                pv_mrt_title: "Efek Variasi P dan T (PV = mRT)",
                pv_mrt_desc: "Persamaan gas ideal (PV = mRT) menunjukkan bahwa untuk massa gas (m) dan konstanta gas (R) tertentu, tekanan (P) berbanding lurus dengan suhu (T) jika volume (V) konstan, dan sebaliknya. Dalam silinder mesin diesel, kompresi (penurunan V) meningkatkan P dan T, yang penting untuk pembakaran sendiri bahan bakar.",
                fuel_injection_title: "Injeksi Bahan Bakar",
                high_pressure_reason: "<strong>Mengapa Tekanan Tinggi Diperlukan:</strong> Tekanan injeksi yang tinggi (150-2000 bar) diperlukan untuk memastikan atomisasi bahan bakar yang sangat halus dan penetrasi yang cepat ke dalam udara terkompresi yang padat di dalam silinder. Ini penting untuk pencampuran yang baik dan pembakaran yang efisien.",
                hydraulic_injector_features: "<strong>Fitur Injektor Bahan Bakar Hidraulik:</strong> Terdiri dari nozel dengan lubang-lubang kecil, katup jarum (needle valve) yang dikontrol oleh tekanan bahan bakar, dan pegas. Tekanan bahan bakar yang cukup tinggi akan mengangkat katup jarum dan menyemprotkan bahan bakar.",
                energy_distribution_title: "Distribusi Energi dari Bahan Bakar",
                energy_distribution_list: [
                    "Kerja Bermanfaat (Output): ~40-50%",
                    "Panas ke Media Pendingin (Air/Minyak): ~20-30%",
                    "Energi yang Tertahan di Gas Buang: ~20-30%",
                    "Energi yang Diserap dalam Gesekan Mesin: ~5-10%",
                    "Energi yang Hilang Melalui Radiasi: ~1-2%"
                ],
                performance_values_title: "Nilai Khas Kinerja Mesin Diesel Propulsi Laut",
                performance_values_list: [
                    "Efisiensi Termal Rem (Brake Thermal Efficiency): ~45-55%",
                    "Efisiensi Mekanis (Mechanical Efficiency): ~85-95%",
                    "Konsumsi Bahan Bakar (Specific Fuel Consumption): ~160-180 g/kWh"
                ]
            }
        },
        construction: {
            title: "1.4.1.1.6 Konstruksi dasar",
            def_title: "Konstruksi Dasar Mesin Diesel",
            def_desc: "Struktur dasar mesin diesel terdiri dari bagian-bagian diam dan bagian-bagian bergerak yang bekerja sama menghasilkan daya.",
            stationary_title: "🔩 Bagian Diam (Stationary Parts)",
            stationary_parts: [
                "• Bedplate: Dasar mesin, menopang komponen berat seperti crankshaft.",
                "• Frame/A-frame: Struktur vertikal yang menghubungkan bedplate dengan blok silinder.",
                "• Cylinder Block: Menampung liner silinder dan jalur pendinginan.",
                "• Cylinder Head: Penutup silinder tempat katup dan injektor bahan bakar berada.",
            ],
            moving_title: "⚙️ Bagian Bergerak (Moving Parts)",
            moving_parts: [
                "• Piston: Bergerak naik-turun di dalam silinder, menerima tekanan dari pembakaran.",
                "• Connecting Rod: Menghubungkan piston dengan crankshaft.",
                "• Crankshaft: Mengubah gerakan linear piston menjadi gerakan rotasi.",
                "• Flywheel: Menyimpan energi kinetik untuk menjaga putaran mesin stabil.",
            ],
        },
        large_bore: {
            title: "1.4.1.1.6.a Detail mesin (dua langkah) bore besar",
            def_title: "Detail Mesin 2-Tak Bore Besar",
            def_desc: "Mesin ini dirancang untuk daya tinggi dan kecepatan rendah, umumnya sebagai mesin penggerak utama kapal besar.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Crosshead: Menghubungkan piston dengan connecting rod melalui piston rod, memisahkan gaya samping dari piston.",
                "• Scavenging Ports: Lubang pada liner silinder untuk masuknya udara bilas, dikontrol oleh gerakan piston.",
                "• Exhaust Valve (Katup Buang): Katup besar di tengah cylinder head untuk mengeluarkan gas buang, dikontrol secara hidraulis atau mekanis.",
                "• Piston Rod & Gland Box: Menghubungkan piston ke crosshead dan mencegah kebocoran minyak pelumas crankcase ke ruang pembakaran.",
                "• Separate Crankcase: Ruang terpisah antara crankcase dan silinder untuk mencegah kontaminasi minyak pelumas.",
            ],
            advantage: "Keunggulan: Daya besar, torsi tinggi pada RPM rendah, dan efisiensi termal yang sangat baik. Cocok untuk propulsi langsung (direct drive) ke baling-baling.",
        },
        medium_speed: {
            title: "1.4.1.1.6.b Mesin diesel (empat langkah) kecepatan sedang & tinggi",
            def_title: "Detail Mesin 4-Tak Kecepatan Menengah & Tinggi",
            def_desc: "Mesin ini digunakan sebagai mesin penggerak utama pada kapal yang lebih kecil atau sebagai mesin bantu (auxiliary engine) untuk generator listrik.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Trunk Piston: Piston yang juga berfungsi sebagai crosshead, menahan gaya samping dan gaya aksial.",
                "• Cylinder Head with Valves: Setiap silinder memiliki katup hisap (intake valve) dan katup buang (exhaust valve) yang dikontrol oleh mekanisme katup (camshaft).",
                "• Connecting Rod: Menghubungkan langsung trunk piston ke crankshaft.",
                "• Wet or Dry Sump: Menggunakan sistem pelumasan basah (wet sump) atau kering (dry sump), di mana minyak pelumas juga melumasi bearing crankshaft.",
                "• Geared Drive: Umumnya membutuhkan gearbox (transmisi) untuk menyesuaikan kecepatan mesin dengan kecepatan baling-baling.",
            ],
            advantage: "Keunggulan: Ukuran lebih kompak, bobot lebih ringan, dan fleksibilitas penggunaan. Cocok untuk mesin bantu atau propulsi dengan gearbox.",
        },
      },
    },
    learning: {
      title: "Tujuan Pembelajaran",
      objectives: [
        { title: "Siklus Mesin Kalor & Gas", desc: "Memahami prinsip siklus mesin kalor dan siklus gas ideal.", en_desc: "Understand heat-engine cycles and ideal gas cycles." },
        { title: "Atomisasi & Pembakaran Bahan Bakar", desc: "Mendeskripsikan proses atomisasi bahan bakar dan tahapan pembakaran pada mesin diesel.", en_desc: "Describe fuel atomization and combustion stages in diesel engines." },
        { title: "Jenis & Prinsip Mesin", desc: "Membedakan jenis dan prinsip kerja berbagai mesin diesel kapal.", en_desc: "Differentiate types and working principles of marine diesel engines." },
        { title: "Konstruksi Dasar", desc: "Mengenal konstruksi dasar mesin: dua langkah (bore besar) dan empat langkah (medium/high speed).", en_desc: "Identify basic construction of two-stroke and four-stroke engines." },
      ],
    },
    references: {
      title: "Sumber Referensi / References",
      intro: "Materi ini disusun berdasarkan referensi utama berikut:",
      list: [
        "IMO Model Course 7.04",
        "Pounder's Marine Diesel Engines (8th Edition)",
        "Basic Engineering Thermodynamics (Harlow) - 5th ed",
        "Motor Engineering Knowledge for Marine Engineers",
        "Introduction to Marine Engineering",
        "STCW 2010 Manila Amendment",
      ],
    },
    footer: {
      copyright: "© 2023 Marine Engineering. All Rights Reserved.",
    },
  },
  en: {
    header: {
      title: "Main Propulsion Engine",
      school: "Marine Engineering - SMKN 9 Pontianak",
      competence: "Competence Level",
      level: "Operational",
    },
    nav: {
      overview: "Overview",
      topics: "Topics",
      learning: "Learning Objectives",
      references: "References",
    },
    overview: {
      function: "Function",
      function_desc: "Marine Engineering at Operational Level",
      function_comp: "Competence: Operate Main and Auxiliary Machinery and Associated Control Systems",
      topic_focus: "Topic Focus",
      topic_focus_desc: "Basic construction and operation principles of machinery systems",
      topic_focus_engine: "(Marine Diesel Engine)",
    },
    topics: {
      title: "Unit & Sub-topics",
      unit: "1.4.1.1 Marine Diesel Engine",
      items: {
        heat_cycle: {
          title: "1.4.1.1.1 Heat-engine cycle",
          def_title: "Definition of Heat-Engine Cycle",
          def_desc: "A heat-engine cycle is a series of thermodynamic processes that repeatedly convert heat energy into mechanical work.",
          otto_title: "🔥 Otto Cycle (Gasoline)",
          otto_points: ["• Constant volume combustion", "• Compression ratio 8:1 - 12:1", "• Efficiency 25-30%"],
          diesel_title: "⚡ Diesel Cycle",
          diesel_points: ["• Constant pressure combustion", "• Compression ratio 14:1 - 23:1", "• Efficiency 35-45%"],
          important: "Important: Diesel engines are more efficient due to higher compression ratios and more controlled combustion.",
          details: {
            title: "Fundamental Principles of Heat-Engine Cycles (Simplified)",
            concepts: [
                {
                    title: "What is a Heat-Engine Cycle?",
                    desc: "Imagine a recipe that you repeat over and over. A heat-engine cycle is a series of steps (thermodynamic processes) that happen in a specific, repeating order to convert heat energy (from fuel) into motion (mechanical work)."
                },
                {
                    title: "Ideal vs. Real Cycles",
                    desc: "To understand engines, we use an 'ideal cycle' as a perfect model. Real-world engines ('practical cycles') are never this perfect due to factors like friction and heat loss, but the ideal model is crucial as a design baseline."
                },
                {
                    title: "The Main Steps in a Cycle",
                    desc: "A cycle typically consists of four basic processes: 1. Compression, 2. Heat Addition (combustion), 3. Expansion (power stroke), and 4. Heat Rejection (exhaust). These can occur at constant volume or constant pressure."
                },
                {
                    title: "The Working Fluid: The Energy Carrier",
                    desc: "All these processes happen to the 'working fluid'. In a diesel engine, this is the compressed air, and then the mixture of air and burning fuel. This fluid is what absorbs heat and pushes the piston to create power."
                },
                {
                    title: "The Main Goal: Maximum Efficiency",
                    desc: "The primary function of the cycle is to produce the most useful work (power) possible from every drop of fuel used. The more efficient the cycle, the less fuel is wasted."
                }
            ],
            formula_title: "Understanding Efficiency with Formulas",
            formula_intro: "Efficiency (symbolized by η) is key to measuring an engine's performance. These formulas help us understand how much heat energy is successfully converted into work.",
            work_formula: "W = Q1 - Q2",
            work_formula_desc: "Work (W) is the heat energy put in (Q1) minus the waste heat energy rejected (Q2). This is the energy that actually becomes power.",
            efficiency_formula: "Efficiency (η) = W / Q1",
            efficiency_formula_desc: "Efficiency is the ratio of the work produced (W) to the total heat energy supplied (Q1). Its value is always less than 100%.",
            application_note: "By understanding this principle, we can analyze why diesel engines have higher efficiency compared to gasoline engines."
          }
        },
        gas_cycle: {
          title: "1.4.1.1.2 Ideal gas cycle",
          def_title: "Definition of Ideal Gas Cycle",
          def_desc: "An ideal gas cycle is a thermodynamic cycle that uses a perfect (ideal) gas as its working fluid. It is a theoretical model that simplifies the behavior of real engines for analysis.",
          cycles_intro: "The following are key ideal gas cycles and the practical engines they model:",
          cycle_types: [
            { name: "Otto Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isochoric (constant volume) heat addition, adiabatic expansion, isochoric heat rejection.", engine_type: "Practical Engine: Spark-ignition reciprocating engine (gasoline engine).", max_vals: "Maximums: ~60 bar & ~2500°C." },
            { name: "Diesel Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isobaric (constant pressure) heat addition, adiabatic expansion, isochoric heat rejection.", engine_type: "Practical Engine: Compression-ignition reciprocating engine (diesel engine).", max_vals: "Maximums: ~120 bar & ~2000°C." },
            { name: "Dual Cycle", pv_diagram_desc: "Processes: A combination of Otto & Diesel. Heat addition occurs partly at constant volume and partly at constant pressure.", engine_type: "Practical Engine: An accurate model for modern, high-speed diesel engines.", max_vals: "Maximums: ~150 bar & ~2200°C." },
            { name: "Joule (Brayton) Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isobaric heat addition, adiabatic expansion, isobaric heat rejection.", engine_type: "Practical Engine: Gas turbine, jet engine.", max_vals: "Maximums: ~30 bar & ~1400°C." }
          ],
          diesel_focus_title: "Focus on the Diesel Cycle: P-V Diagram & Efficiency",
          pv_diagram_title: "📊 P-V (Pressure-Volume) Diagram for Ideal Diesel Cycle",
          pv_steps: [
            { title: "1→2: Adiabatic Compression", desc: "Air is compressed, raising its pressure and temperature." },
            { title: "2→3: Isobaric Heat Addition", desc: "Fuel is injected and combusts at constant pressure." },
            { title: "3→4: Adiabatic Expansion", desc: "Hot gas expands, pushing the piston (power stroke)." },
            { title: "4→1: Isochoric Heat Rejection", desc: "Heat is rejected at constant volume." }
          ],
          efficiency_title: "🔢 Thermal Efficiency Formula for Diesel Cycle",
          efficiency_formula: "η = 1 - (1/r^(γ-1)) * [(ρ^γ - 1)/(γ(ρ - 1))]",
          efficiency_vars: [
            "η = Thermal efficiency",
            "r = Compression ratio (V1/V2)",
            "ρ = Cut-off ratio (V3/V2)",
            "γ = Specific heat ratio (Cp/Cv)"
          ],
          acting_title: "Single-Acting vs. Double-Acting",
          acting_desc: "This term applies to reciprocating engines:",
          single_acting: "<strong>Single-Acting:</strong> The working fluid acts on only one side of the piston. Nearly all modern engines are single-acting.",
          double_acting: "<strong>Double-Acting:</strong> The working fluid acts alternately on both sides of the piston, producing a power stroke in each direction. Commonly found in steam engines or large compressors.",
          timing_diagram_title: "Valve Timing Diagram (Example for 4-Stroke Diesel)",
          timing_diagram_intro: "This diagram shows the crank angles at which valves open and close to optimize engine performance.",
          timing_events: [
            { event: "Intake Valve Opens (IVO)", angle: "10-20° Before TDC" },
            { event: "Intake Valve Closes (IVC)", angle: "30-40° After BDC" },
            { event: "Fuel Injection Starts", angle: "5-15° Before TDC" },
            { event: "Exhaust Valve Opens (EVO)", angle: "40-50° Before BDC" },
            { event: "Exhaust Valve Closes (EVC)", angle: "10-20° After TDC" }
          ],
          timing_note: "Note: The 'valve overlap' (intake and exhaust valves open simultaneously around TDC) helps purge exhaust gases (scavenging)."
        },
        combustion: {
            title: "1.4.1.1.3 Atomisasi & pembakaran bahan bakar diesel",
            def_title: "Fuel Atomization & Combustion",
            def_desc: "The process of breaking down fuel into fine particles for optimal combustion.",
            atomization_process: "💧 Atomization Process",
            atomization_steps: [
                { title: "Injeksi", desc: "High pressure<br>150-2000 bar" },
                { title: "Atomisasi", desc: "Partikel 10-50 μm<br>Spray cone" },
                { title: "Pencampuran", desc: "Dengan udara panas<br>600-800°C" },
            ],
            combustion_stages: "🔥 Tahapan Pembakaran",
            stages: [
                { id: "1", title: "Ignition Delay:", desc: "Persiapan pembakaran (0.5-1.5 ms)" },
                { id: "2", title: "Rapid Combustion:", desc: "Pembakaran cepat (1-2 ms)" },
                { id: "3", title: "Controlled Combustion:", desc: "Pembakaran terkontrol (2-4 ms)" },
                { id: "4", title: "After Burning:", desc: "Pembakaran lanjutan (1-2 ms)" },
            ],
            factors_title: "⚙️ Faktor yang Mempengaruhi",
            factors_list1: ["• Tekanan injeksi bahan bakar", "• Temperatur udara kompresi", "• Kualitas atomisasi (ukuran droplet)"],
            factors_list2: ["• Timing injeksi", "• Turbulensi udara dalam silinder", "• Cetane number bahan bakar"],
            application: "Aplikasi Marine: Mesin kapal menggunakan Heavy Fuel Oil (HFO) yang memerlukan pemanasan dan atomisasi khusus untuk pembakaran optimal.",
            details: {
                process_title: "Proses Kimia & Energi Pembakaran",
                process_desc: "Pembakaran adalah reaksi kimia antara bahan bakar (hidrokarbon) dan oksigen dari udara. Reaksi ini melepaskan energi panas yang kemudian digunakan untuk melakukan kerja termodinamika.",
                cv_title: "Nilai Kalor (Calorific Value - CV)",
                cv_desc: "Panas yang dilepaskan saat satu unit zat terbakar. Untuk bahan bakar padat/cair, satuannya per massa (kJ/kg); untuk gas, per volume (kJ/m³).",
                composition_title: "Komposisi & Sifat Bahan Bakar Kapal",
                combustibles_title: "Unsur Mudah Terbakar Utama & Nilai Kalornya",
                combustibles: [
                    "Karbon (C): ~33.800 kJ/kg",
                    "Hidrogen (H): ~144.000 kJ/kg",
                    "Belerang (S): ~9.300 kJ/kg"
                ],
                undesirables_title: "Unsur yang Tidak Diinginkan",
                undesirables: [
                    "<strong>Belerang (S):</strong> Meskipun mudah terbakar, ia menghasilkan emisi SOx dan dapat membentuk asam korosif.",
                    "<strong>Natrium (Na) & Vanadium (V):</strong> Membentuk senyawa korosif pada suhu tinggi, menyebabkan 'korosi panas' pada komponen mesin."
                ],
                fuel_properties_title: "Sifat Khas Bahan Bakar & Udara",
                fuel_properties: [
                    "Komposisi Udara: ~21% Oksigen, ~79% Nitrogen (berdasarkan volume).",
                    "Nilai Kalor Khas Marine Diesel: ~42.700 kJ/kg."
                ],
                injector_title: "Detail Nozel Injektor Bahan Bakar",
                atomization_swirl_title: "Atomisasi, Swirl, dan Penetrasi",
                atomization_swirl_desc: "<strong>Atomisasi:</strong> Nozel injektor memaksa bahan bakar melalui lubang-lubang kecil bertekanan tinggi, memecahnya menjadi kabut halus. Ini meningkatkan luas permukaan untuk pencampuran dan penguapan yang cepat.<br/><br/><strong>Swirl & Penetrasi:</strong> 'Swirl' (pusaran) udara di dalam silinder membantu mencampur kabut bahan bakar secara merata. 'Penetrasi' adalah jarak semprotan bahan bakar. Keseimbangan yang tepat memastikan bahan bakar mencapai semua oksigen tanpa mengenai dinding silinder.",
                injector_care_title: "Perawatan Injektor",
                injector_care_desc: "Lubang nozel sangat presisi dan harus selalu bersih. Penyumbatan atau kerusakan menyebabkan atomisasi buruk, pembakaran tidak sempurna, deposit karbon, dan kerusakan mesin."
            }
        },
        engine_types: {
            title: "1.4.1.1.4 Jenis-jenis mesin",
            def_title: "Klasifikasi Mesin Diesel Kapal",
            def_desc: "Mesin diesel kapal diklasifikasikan berdasarkan kecepatan, ukuran, dan aplikasinya.",
            by_speed: "🚢 Berdasarkan Kecepatan",
            speeds: [
                { title: "Low Speed", rpm: "60-150 RPM", use: "Main Engine", type: "2-stroke", bore: "Bore: 260-980mm" },
                { title: "Medium Speed", rpm: "300-1000 RPM", use: "Main/Auxiliary", type: "4-stroke", bore: "Bore: 120-480mm" },
                { title: "High Speed", rpm: "1000-5000 RPM", use: "Auxiliary Engine", type: "4-stroke", bore: "Bore: 80-200mm" },
            ],
            by_app: "⚙️ Berdasarkan Aplikasi",
            apps: {
                main: { title: "Main Engine", points: ["• Propulsi utama kapal", "• Direct drive ke propeller", "• Power: 1000-100,000 HP", "• Crosshead atau Trunk piston"] },
                aux: { title: "Auxiliary Engine", points: ["• Generator listrik", "• Emergency power", "• Power: 100-5000 HP", "• Trunk piston design"] },
                dual: { title: "Dual Fuel Engine", points: ["• Gas + Marine Gas Oil", "• Eco-friendly operation", "• Lower emissions", "• LNG carriers"] },
                hybrid: { title: "Hybrid Engine", points: ["• Diesel + Electric motor", "• Battery backup", "• Fuel efficiency", "• Port operations"] },
            },
            manufacturers: "🏭 Manufacturer Populer",
            brands: [
                { name: "MAN B&W", type: "Low Speed" },
                { name: "Wärtsilä", type: "Medium Speed" },
                { name: "Caterpillar", type: "High Speed" },
                { name: "Mitsubishi", type: "All Types" },
            ],
            trend: "Trend Modern: Mesin diesel kapal modern menggunakan teknologi common rail, electronic control, dan sistem SCR untuk mengurangi emisi NOx dan SOx.",
            details: {
                title: "Wawasan Klasifikasi dan Konstruksi Rinci",
                intro: "Mesin diesel kapal secara umum dikategorikan berdasarkan diameter silinder (bore) dan kecepatan putarannya, yang menentukan konstruksi dan aplikasinya:",
                points: [
                    {
                        title: "Mesin Bore Besar vs. Mesin Kecil",
                        desc: "Mesin <strong>bore besar</strong> (umumnya kecepatan rendah) dilengkapi dengan <strong>batang torak (piston rod) dan kepala silang (crosshead)</strong>. Sebaliknya, mesin diesel yang lebih kecil (kecepatan menengah/tinggi) menggunakan <strong>piston jenis trunk (trunk piston)</strong> dan <strong>pena torak (gudgeon pin)</strong>."
                    },
                    {
                        title: "Aplikasi Berdasarkan Kecepatan",
                        desc: "Mesin <strong>kecepatan rendah</strong> hampir selalu terhubung langsung ke baling-baling untuk propulsi utama. Mesin <strong>kecepatan menengah dan tinggi</strong> sering digunakan sebagai penggerak langsung untuk generator listrik. Mesin kecepatan menengah (dan terkadang kecepatan tinggi) juga digunakan untuk propulsi utama, tetapi melalui <strong>gearbox pengurang kecepatan</strong>."
                    }
                ]
            }
        },
        principles: {
            title: "1.4.1.1.5 Prinsip-prinsip mesin",
            def_title: "Prinsip Kerja Mesin Diesel & Bensin",
            def_desc: "Prinsip kerja mesin torak diklasifikasikan menjadi siklus 2-tak dan 4-tak, dengan perbedaan kunci antara mesin diesel dan bensin.",
            four_stroke_title: "⚙️ Siklus Mesin 4-Tak (Empat Langkah)",
            four_stroke_steps: [
                { title: "1. Langkah Hisap", desc: "Piston turun, katup hisap terbuka. <strong>Diesel:</strong> Hanya udara masuk. <strong>Bensin:</strong> Campuran udara-bensin masuk." },
                { title: "2. Langkah Kompresi", desc: "Piston naik, katup tertutup, memampatkan isi silinder dan menaikkan suhunya." },
                { title: "3. Langkah Kerja", desc: "<strong>Diesel:</strong> Bahan bakar diinjeksikan ke udara panas & terbakar sendiri. <strong>Bensin:</strong> Busi menyalakan campuran udara-bensin. Ledakan mendorong piston turun." },
                { title: "4. Langkah Buang", desc: "Piston naik, katup buang terbuka, mendorong gas sisa keluar." }
            ],
            four_stroke_note: "Satu siklus kerja memerlukan dua putaran poros engkol (720°).",
            two_stroke_title: "⚙️ Siklus Mesin 2-Tak (Dua Langkah)",
            two_stroke_steps: [
                { title: "1. Langkah Naik (Kompresi)", desc: "Piston naik, memampatkan udara di atasnya sambil menarik campuran baru ke dalam crankcase di bawahnya." },
                { title: "2. Langkah Turun (Kerja & Bilas)", desc: "Pembakaran mendorong piston turun. Gerakan ini membuka port buang, lalu port bilas, memungkinkan campuran baru masuk dan mendorong gas sisa keluar (scavenging)." }
            ],
            two_stroke_note: "Satu siklus kerja memerlukan satu putaran poros engkol (360°).",
            details: {
                indicator_title: "Diagram Indikator & Pengukuran Tekanan",
                indicator_desc: "Diagram indikator menunjukkan hubungan tekanan dan volume di dalam silinder mesin. Meskipun tidak dapat digambar di sini, diagram ini penting untuk menganalisis kinerja mesin.",
                indicator_problems: "<strong>Masalah Pengambilan Diagram Indikator:</strong> Sulit didapatkan dari mesin kecepatan tinggi karena perubahan tekanan yang sangat cepat. Untuk mesin kecepatan rendah dan menengah, lebih mudah namun tetap memerlukan peralatan khusus.",
                peak_pressure: "<strong>Pengukuran Tekanan Puncak:</strong> Tekanan puncak sering diukur untuk memberikan indikasi daya dan kinerja mesin.",
                power_calc_title: "Perhitungan Daya Mesin Diesel",
                power_formula_intro: "Daya mesin diesel dapat dihitung menggunakan Mean Effective Pressure (m.e.p.) dan dimensi mesin:",
                power_formula: "Daya Indikasi (kW) = (m.e.p. × L × A × N × n) / (2 × 60 × 1000) untuk 4-tak, atau (m.e.p. × L × A × N × n) / (60 × 1000) untuk 2-tak",
                power_vars: [
                    "m.e.p. = Mean Effective Pressure (kPa)",
                    "L = Panjang langkah (meter)",
                    "A = Luas area piston (m²)",
                    "N = Jumlah silinder",
                    "n = RPM (putaran per menit)"
                ],
                compression_pressure_title: "Tekanan Kompresi & Maksimum Khas",
                compression_pressure_table: [
                    { type: "Low-Speed Engine", compression: "~100-120 bar", max_pressure: "~150-180 bar" },
                    { type: "Medium-Speed Engine", compression: "~120-140 bar", max_pressure: "~180-220 bar" },
                    { type: "High-Speed Engine", compression: "~140-160 bar", max_pressure: "~200-250 bar" }
                ],
                supercharging_title: "Supercharging (Pengisian Super)",
                supercharging_reason: "<strong>Alasan Supercharging:</strong> Untuk meningkatkan jumlah udara yang masuk ke silinder, sehingga lebih banyak bahan bakar dapat dibakar dan menghasilkan daya yang lebih tinggi dari ukuran mesin yang sama. Ini meningkatkan efisiensi dan daya spesifik.",
                supercharge_pressures: "<strong>Tekanan Supercharge Khas:</strong> Umumnya 1.5 - 4.0 bar di atas tekanan atmosfer.",
                supercharging_system: "<strong>Sistem Supercharging:</strong> Biasanya menggunakan turbocharger, yang terdiri dari turbin yang digerakkan oleh gas buang dan kompresor yang mengkompresi udara masuk. Udara terkompresi kemudian didinginkan oleh intercooler sebelum masuk ke silinder.",
                pv_mrt_title: "Efek Variasi P dan T (PV = mRT)",
                pv_mrt_desc: "Persamaan gas ideal (PV = mRT) menunjukkan bahwa untuk massa gas (m) dan konstanta gas (R) tertentu, tekanan (P) berbanding lurus dengan suhu (T) jika volume (V) konstan, dan sebaliknya. Dalam silinder mesin diesel, kompresi (penurunan V) meningkatkan P dan T, yang penting untuk pembakaran sendiri bahan bakar.",
                fuel_injection_title: "Injeksi Bahan Bakar",
                high_pressure_reason: "<strong>Mengapa Tekanan Tinggi Diperlukan:</strong> Tekanan injeksi yang tinggi (150-2000 bar) diperlukan untuk memastikan atomisasi bahan bakar yang sangat halus dan penetrasi yang cepat ke dalam udara terkompresi yang padat di dalam silinder. Ini penting untuk pencampuran yang baik dan pembakaran yang efisien.",
                hydraulic_injector_features: "<strong>Fitur Injektor Bahan Bakar Hidraulik:</strong> Terdiri dari nozel dengan lubang-lubang kecil, katup jarum (needle valve) yang dikontrol oleh tekanan bahan bakar, dan pegas. Tekanan bahan bakar yang cukup tinggi akan mengangkat katup jarum dan menyemprotkan bahan bakar.",
                energy_distribution_title: "Distribusi Energi dari Bahan Bakar",
                energy_distribution_list: [
                    "Kerja Bermanfaat (Output): ~40-50%",
                    "Panas ke Media Pendingin (Air/Minyak): ~20-30%",
                    "Energi yang Tertahan di Gas Buang: ~20-30%",
                    "Energi yang Diserap dalam Gesekan Mesin: ~5-10%",
                    "Energi yang Hilang Melalui Radiasi: ~1-2%"
                ],
                performance_values_title: "Nilai Khas Kinerja Mesin Diesel Propulsi Laut",
                performance_values_list: [
                    "Efisiensi Termal Rem (Brake Thermal Efficiency): ~45-55%",
                    "Efisiensi Mekanis (Mechanical Efficiency): ~85-95%",
                    "Konsumsi Bahan Bakar (Specific Fuel Consumption): ~160-180 g/kWh"
                ]
            }
        },
        construction: {
            title: "1.4.1.1.6 Konstruksi dasar",
            def_title: "Konstruksi Dasar Mesin Diesel",
            def_desc: "Struktur dasar mesin diesel terdiri dari bagian-bagian diam dan bagian-bagian bergerak yang bekerja sama menghasilkan daya.",
            stationary_title: "🔩 Bagian Diam (Stationary Parts)",
            stationary_parts: [
                "• Bedplate: Dasar mesin, menopang komponen berat seperti crankshaft.",
                "• Frame/A-frame: Struktur vertikal yang menghubungkan bedplate dengan blok silinder.",
                "• Cylinder Block: Menampung liner silinder dan jalur pendinginan.",
                "• Cylinder Head: Penutup silinder tempat katup dan injektor bahan bakar berada.",
            ],
            moving_title: "⚙️ Bagian Bergerak (Moving Parts)",
            moving_parts: [
                "• Piston: Bergerak naik-turun di dalam silinder, menerima tekanan dari pembakaran.",
                "• Connecting Rod: Menghubungkan piston dengan crankshaft.",
                "• Crankshaft: Mengubah gerakan linear piston menjadi gerakan rotasi.",
                "• Flywheel: Menyimpan energi kinetik untuk menjaga putaran mesin stabil.",
            ],
        },
        large_bore: {
            title: "1.4.1.1.6.a Detail mesin (dua langkah) bore besar",
            def_title: "Detail Mesin 2-Tak Bore Besar",
            def_desc: "Mesin ini dirancang untuk daya tinggi dan kecepatan rendah, umumnya sebagai mesin penggerak utama kapal besar.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Crosshead: Menghubungkan piston dengan connecting rod melalui piston rod, memisahkan gaya samping dari piston.",
                "• Scavenging Ports: Lubang pada liner silinder untuk masuknya udara bilas, dikontrol oleh gerakan piston.",
                "• Exhaust Valve (Katup Buang): Katup besar di tengah cylinder head untuk mengeluarkan gas buang, dikontrol secara hidraulis atau mekanis.",
                "• Piston Rod & Gland Box: Menghubungkan piston ke crosshead dan mencegah kebocoran minyak pelumas crankcase ke ruang pembakaran.",
                "• Separate Crankcase: Ruang terpisah antara crankcase dan silinder untuk mencegah kontaminasi minyak pelumas.",
            ],
            advantage: "Keunggulan: Daya besar, torsi tinggi pada RPM rendah, dan efisiensi termal yang sangat baik. Cocok untuk propulsi langsung (direct drive) ke baling-baling.",
        },
        medium_speed: {
            title: "1.4.1.1.6.b Mesin diesel (empat langkah) kecepatan sedang & tinggi",
            def_title: "Detail Mesin 4-Tak Kecepatan Menengah & Tinggi",
            def_desc: "Mesin ini digunakan sebagai mesin penggerak utama pada kapal yang lebih kecil atau sebagai mesin bantu (auxiliary engine) untuk generator listrik.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Trunk Piston: Piston yang juga berfungsi sebagai crosshead, menahan gaya samping dan gaya aksial.",
                "• Cylinder Head with Valves: Setiap silinder memiliki katup hisap (intake valve) dan katup buang (exhaust valve) yang dikontrol oleh mekanisme katup (camshaft).",
                "• Connecting Rod: Menghubungkan langsung trunk piston ke crankshaft.",
                "• Wet or Dry Sump: Menggunakan sistem pelumasan basah (wet sump) atau kering (dry sump), di mana minyak pelumas juga melumasi bearing crankshaft.",
                "• Geared Drive: Umumnya membutuhkan gearbox (transmisi) untuk menyesuaikan kecepatan mesin dengan kecepatan baling-baling.",
            ],
            advantage: "Keunggulan: Ukuran lebih kompak, bobot lebih ringan, dan fleksibilitas penggunaan. Cocok untuk mesin bantu atau propulsi dengan gearbox.",
        },
      },
    },
    learning: {
      title: "Tujuan Pembelajaran",
      objectives: [
        { title: "Siklus Mesin Kalor & Gas", desc: "Memahami prinsip siklus mesin kalor dan siklus gas ideal.", en_desc: "Understand heat-engine cycles and ideal gas cycles." },
        { title: "Atomisasi & Pembakaran Bahan Bakar", desc: "Mendeskripsikan proses atomisasi bahan bakar dan tahapan pembakaran pada mesin diesel.", en_desc: "Describe fuel atomization and combustion stages in diesel engines." },
        { title: "Jenis & Prinsip Mesin", desc: "Membedakan jenis dan prinsip kerja berbagai mesin diesel kapal.", en_desc: "Differentiate types and working principles of marine diesel engines." },
        { title: "Konstruksi Dasar", desc: "Mengenal konstruksi dasar mesin: dua langkah (bore besar) dan empat langkah (medium/high speed).", en_desc: "Identify basic construction of two-stroke and four-stroke engines." },
      ],
    },
    references: {
      title: "Sumber Referensi / References",
      intro: "Materi ini disusun berdasarkan referensi utama berikut:",
      list: [
        "IMO Model Course 7.04",
        "Pounder's Marine Diesel Engines (8th Edition)",
        "Basic Engineering Thermodynamics (Harlow) - 5th ed",
        "Motor Engineering Knowledge for Marine Engineers",
        "Introduction to Marine Engineering",
        "STCW 2010 Manila Amendment",
      ],
    },
    footer: {
      copyright: "© 2023 Marine Engineering. All Rights Reserved.",
    },
  },
  en: {
    header: {
      title: "Main Propulsion Engine",
      school: "Marine Engineering - SMKN 9 Pontianak",
      competence: "Competence Level",
      level: "Operational",
    },
    nav: {
      overview: "Overview",
      topics: "Topics",
      learning: "Learning Objectives",
      references: "References",
    },
    overview: {
      function: "Function",
      function_desc: "Marine Engineering at Operational Level",
      function_comp: "Competence: Operate Main and Auxiliary Machinery and Associated Control Systems",
      topic_focus: "Topic Focus",
      topic_focus_desc: "Basic construction and operation principles of machinery systems",
      topic_focus_engine: "(Marine Diesel Engine)",
    },
    topics: {
      title: "Unit & Sub-topics",
      unit: "1.4.1.1 Marine Diesel Engine",
      items: {
        heat_cycle: {
          title: "1.4.1.1.1 Heat-engine cycle",
          def_title: "Definition of Heat-Engine Cycle",
          def_desc: "A heat-engine cycle is a series of thermodynamic processes that repeatedly convert heat energy into mechanical work.",
          otto_title: "🔥 Otto Cycle (Gasoline)",
          otto_points: ["• Constant volume combustion", "• Compression ratio 8:1 - 12:1", "• Efficiency 25-30%"],
          diesel_title: "⚡ Diesel Cycle",
          diesel_points: ["• Constant pressure combustion", "• Compression ratio 14:1 - 23:1", "• Efficiency 35-45%"],
          important: "Important: Diesel engines are more efficient due to higher compression ratios and more controlled combustion.",
          details: {
            title: "Fundamental Principles of Heat-Engine Cycles (Simplified)",
            concepts: [
                {
                    title: "What is a Heat-Engine Cycle?",
                    desc: "Imagine a recipe that you repeat over and over. A heat-engine cycle is a series of steps (thermodynamic processes) that happen in a specific, repeating order to convert heat energy (from fuel) into motion (mechanical work)."
                },
                {
                    title: "Ideal vs. Real Cycles",
                    desc: "To understand engines, we use an 'ideal cycle' as a perfect model. Real-world engines ('practical cycles') are never this perfect due to factors like friction and heat loss, but the ideal model is crucial as a design baseline."
                },
                {
                    title: "The Main Steps in a Cycle",
                    desc: "A cycle typically consists of four basic processes: 1. Compression, 2. Heat Addition (combustion), 3. Expansion (power stroke), and 4. Heat Rejection (exhaust). These can occur at constant volume or constant pressure."
                },
                {
                    title: "The Working Fluid: The Energy Carrier",
                    desc: "All these processes happen to the 'working fluid'. In a diesel engine, this is the compressed air, and then the mixture of air and burning fuel. This fluid is what absorbs heat and pushes the piston to create power."
                },
                {
                    title: "The Main Goal: Maximum Efficiency",
                    desc: "The primary function of the cycle is to produce the most useful work (power) possible from every drop of fuel used. The more efficient the cycle, the less fuel is wasted."
                }
            ],
            formula_title: "Understanding Efficiency with Formulas",
            formula_intro: "Efficiency (symbolized by η) is key to measuring an engine's performance. These formulas help us understand how much heat energy is successfully converted into work.",
            work_formula: "W = Q1 - Q2",
            work_formula_desc: "Work (W) is the heat energy put in (Q1) minus the waste heat energy rejected (Q2). This is the energy that actually becomes power.",
            efficiency_formula: "Efficiency (η) = W / Q1",
            efficiency_formula_desc: "Efficiency is the ratio of the work produced (W) to the total heat energy supplied (Q1). Its value is always less than 100%.",
            application_note: "By understanding this principle, we can analyze why diesel engines have higher efficiency compared to gasoline engines."
          }
        },
        gas_cycle: {
          title: "1.4.1.1.2 Ideal gas cycle",
          def_title: "Definition of Ideal Gas Cycle",
          def_desc: "An ideal gas cycle is a thermodynamic cycle that uses a perfect (ideal) gas as its working fluid. It is a theoretical model that simplifies the behavior of real engines for analysis.",
          cycles_intro: "The following are key ideal gas cycles and the practical engines they model:",
          cycle_types: [
            { name: "Otto Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isochoric (constant volume) heat addition, adiabatic expansion, isochoric heat rejection.", engine_type: "Practical Engine: Spark-ignition reciprocating engine (gasoline engine).", max_vals: "Maximums: ~60 bar & ~2500°C." },
            { name: "Diesel Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isobaric (constant pressure) heat addition, adiabatic expansion, isochoric heat rejection.", engine_type: "Practical Engine: Compression-ignition reciprocating engine (diesel engine).", max_vals: "Maximums: ~120 bar & ~2000°C." },
            { name: "Dual Cycle", pv_diagram_desc: "Processes: A combination of Otto & Diesel. Heat addition occurs partly at constant volume and partly at constant pressure.", engine_type: "Practical Engine: An accurate model for modern, high-speed diesel engines.", max_vals: "Maximums: ~150 bar & ~2200°C." },
            { name: "Joule (Brayton) Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isobaric heat addition, adiabatic expansion, isobaric heat rejection.", engine_type: "Practical Engine: Gas turbine, jet engine.", max_vals: "Maximums: ~30 bar & ~1400°C." }
          ],
          diesel_focus_title: "Focus on the Diesel Cycle: P-V Diagram & Efficiency",
          pv_diagram_title: "📊 P-V (Pressure-Volume) Diagram for Ideal Diesel Cycle",
          pv_steps: [
            { title: "1→2: Adiabatic Compression", desc: "Air is compressed, raising its pressure and temperature." },
            { title: "2→3: Isobaric Heat Addition", desc: "Fuel is injected and combusts at constant pressure." },
            { title: "3→4: Adiabatic Expansion", desc: "Hot gas expands, pushing the piston (power stroke)." },
            { title: "4→1: Isochoric Heat Rejection", desc: "Heat is rejected at constant volume." }
          ],
          efficiency_title: "🔢 Thermal Efficiency Formula for Diesel Cycle",
          efficiency_formula: "η = 1 - (1/r^(γ-1)) * [(ρ^γ - 1)/(γ(ρ - 1))]",
          efficiency_vars: [
            "η = Thermal efficiency",
            "r = Compression ratio (V1/V2)",
            "ρ = Cut-off ratio (V3/V2)",
            "γ = Specific heat ratio (Cp/Cv)"
          ],
          acting_title: "Single-Acting vs. Double-Acting",
          acting_desc: "This term applies to reciprocating engines:",
          single_acting: "<strong>Single-Acting:</strong> The working fluid acts on only one side of the piston. Nearly all modern engines are single-acting.",
          double_acting: "<strong>Double-Acting:</strong> The working fluid acts alternately on both sides of the piston, producing a power stroke in each direction. Commonly found in steam engines or large compressors.",
          timing_diagram_title: "Valve Timing Diagram (Example for 4-Stroke Diesel)",
          timing_diagram_intro: "This diagram shows the crank angles at which valves open and close to optimize engine performance.",
          timing_events: [
            { event: "Intake Valve Opens (IVO)", angle: "10-20° Before TDC" },
            { event: "Intake Valve Closes (IVC)", angle: "30-40° After BDC" },
            { event: "Fuel Injection Starts", angle: "5-15° Before TDC" },
            { event: "Exhaust Valve Opens (EVO)", angle: "40-50° Before BDC" },
            { event: "Exhaust Valve Closes (EVC)", angle: "10-20° After TDC" }
          ],
          timing_note: "Note: The 'valve overlap' (intake and exhaust valves open simultaneously around TDC) helps purge exhaust gases (scavenging)."
        },
        combustion: {
            title: "1.4.1.1.3 Atomisasi & pembakaran bahan bakar diesel",
            def_title: "Fuel Atomization & Combustion",
            def_desc: "The process of breaking down fuel into fine particles for optimal combustion.",
            atomization_process: "💧 Proses Atomisasi",
            atomization_steps: [
                { title: "Injeksi", desc: "Tekanan tinggi<br>150-2000 bar" },
                { title: "Atomisasi", desc: "Partikel 10-50 μm<br>Spray cone" },
                { title: "Pencampuran", desc: "Dengan udara panas<br>600-800°C" },
            ],
            combustion_stages: "🔥 Tahapan Pembakaran",
            stages: [
                { id: "1", title: "Ignition Delay:", desc: "Persiapan pembakaran (0.5-1.5 ms)" },
                { id: "2", title: "Rapid Combustion:", desc: "Pembakaran cepat (1-2 ms)" },
                { id: "3", title: "Controlled Combustion:", desc: "Pembakaran terkontrol (2-4 ms)" },
                { id: "4", title: "After Burning:", desc: "Pembakaran lanjutan (1-2 ms)" },
            ],
            factors_title: "⚙️ Faktor yang Mempengaruhi",
            factors_list1: ["• Tekanan injeksi bahan bakar", "• Temperatur udara kompresi", "• Kualitas atomisasi (ukuran droplet)"],
            factors_list2: ["• Timing injeksi", "• Turbulensi udara dalam silinder", "• Cetane number bahan bakar"],
            application: "Aplikasi Marine: Mesin kapal menggunakan Heavy Fuel Oil (HFO) yang memerlukan pemanasan dan atomisasi khusus untuk pembakaran optimal.",
            details: {
                process_title: "Proses Kimia & Energi Pembakaran",
                process_desc: "Pembakaran adalah reaksi kimia antara bahan bakar (hidrokarbon) dan oksigen dari udara. Reaksi ini melepaskan energi panas yang kemudian digunakan untuk melakukan kerja termodinamika.",
                cv_title: "Nilai Kalor (Calorific Value - CV)",
                cv_desc: "Panas yang dilepaskan saat satu unit zat terbakar. Untuk bahan bakar padat/cair, satuannya per massa (kJ/kg); untuk gas, per volume (kJ/m³).",
                composition_title: "Komposisi & Sifat Bahan Bakar Kapal",
                combustibles_title: "Unsur Mudah Terbakar Utama & Nilai Kalornya",
                combustibles: [
                    "Karbon (C): ~33.800 kJ/kg",
                    "Hidrogen (H): ~144.000 kJ/kg",
                    "Belerang (S): ~9.300 kJ/kg"
                ],
                undesirables_title: "Unsur yang Tidak Diinginkan",
                undesirables: [
                    "<strong>Belerang (S):</strong> Meskipun mudah terbakar, ia menghasilkan emisi SOx dan dapat membentuk asam korosif.",
                    "<strong>Natrium (Na) & Vanadium (V):</strong> Membentuk senyawa korosif pada suhu tinggi, menyebabkan 'korosi panas' pada komponen mesin."
                ],
                fuel_properties_title: "Sifat Khas Bahan Bakar & Udara",
                fuel_properties: [
                    "Komposisi Udara: ~21% Oksigen, ~79% Nitrogen (berdasarkan volume).",
                    "Nilai Kalor Khas Marine Diesel: ~42.700 kJ/kg."
                ],
                injector_title: "Detail Nozel Injektor Bahan Bakar",
                atomization_swirl_title: "Atomisasi, Swirl, dan Penetrasi",
                atomization_swirl_desc: "<strong>Atomisasi:</strong> Nozel injektor memaksa bahan bakar melalui lubang-lubang kecil bertekanan tinggi, memecahnya menjadi kabut halus. Ini meningkatkan luas permukaan untuk pencampuran dan penguapan yang cepat.<br/><br/><strong>Swirl & Penetrasi:</strong> 'Swirl' (pusaran) udara di dalam silinder membantu mencampur kabut bahan bakar secara merata. 'Penetrasi' adalah jarak semprotan bahan bakar. Keseimbangan yang tepat memastikan bahan bakar mencapai semua oksigen tanpa mengenai dinding silinder.",
                injector_care_title: "Perawatan Injektor",
                injector_care_desc: "Lubang nozel sangat presisi dan harus selalu bersih. Penyumbatan atau kerusakan menyebabkan atomisasi buruk, pembakaran tidak sempurna, deposit karbon, dan kerusakan mesin."
            }
        },
        engine_types: {
            title: "1.4.1.1.4 Jenis-jenis mesin",
            def_title: "Klasifikasi Mesin Diesel Kapal",
            def_desc: "Mesin diesel kapal diklasifikasikan berdasarkan kecepatan, ukuran, dan aplikasinya.",
            by_speed: "🚢 Berdasarkan Kecepatan",
            speeds: [
                { title: "Low Speed", rpm: "60-150 RPM", use: "Main Engine", type: "2-stroke", bore: "Bore: 260-980mm" },
                { title: "Medium Speed", rpm: "300-1000 RPM", use: "Main/Auxiliary", type: "4-stroke", bore: "Bore: 120-480mm" },
                { title: "High Speed", rpm: "1000-5000 RPM", use: "Auxiliary Engine", type: "4-stroke", bore: "Bore: 80-200mm" },
            ],
            by_app: "⚙️ Berdasarkan Aplikasi",
            apps: {
                main: { title: "Main Engine", points: ["• Propulsi utama kapal", "• Direct drive ke propeller", "• Power: 1000-100,000 HP", "• Crosshead atau Trunk piston"] },
                aux: { title: "Auxiliary Engine", points: ["• Generator listrik", "• Emergency power", "• Power: 100-5000 HP", "• Trunk piston design"] },
                dual: { title: "Dual Fuel Engine", points: ["• Gas + Marine Gas Oil", "• Eco-friendly operation", "• Lower emissions", "• LNG carriers"] },
                hybrid: { title: "Hybrid Engine", points: ["• Diesel + Electric motor", "• Battery backup", "• Fuel efficiency", "• Port operations"] },
            },
            manufacturers: "🏭 Manufacturer Populer",
            brands: [
                { name: "MAN B&W", type: "Low Speed" },
                { name: "Wärtsilä", type: "Medium Speed" },
                { name: "Caterpillar", type: "High Speed" },
                { name: "Mitsubishi", type: "All Types" },
            ],
            trend: "Trend Modern: Mesin diesel kapal modern menggunakan teknologi common rail, electronic control, dan sistem SCR untuk mengurangi emisi NOx dan SOx.",
            details: {
                title: "Wawasan Klasifikasi dan Konstruksi Rinci",
                intro: "Mesin diesel kapal secara umum dikategorikan berdasarkan diameter silinder (bore) dan kecepatan putarannya, yang menentukan konstruksi dan aplikasinya:",
                points: [
                    {
                        title: "Mesin Bore Besar vs. Mesin Kecil",
                        desc: "Mesin <strong>bore besar</strong> (umumnya kecepatan rendah) dilengkapi dengan <strong>batang torak (piston rod) dan kepala silang (crosshead)</strong>. Sebaliknya, mesin diesel yang lebih kecil (kecepatan menengah/tinggi) menggunakan <strong>piston jenis trunk (trunk piston)</strong> dan <strong>pena torak (gudgeon pin)</strong>."
                    },
                    {
                        title: "Aplikasi Berdasarkan Kecepatan",
                        desc: "Mesin <strong>kecepatan rendah</strong> hampir selalu terhubung langsung ke baling-baling untuk propulsi utama. Mesin <strong>kecepatan menengah dan tinggi</strong> sering digunakan sebagai penggerak langsung untuk generator listrik. Mesin kecepatan menengah (dan terkadang kecepatan tinggi) juga digunakan untuk propulsi utama, tetapi melalui <strong>gearbox pengurang kecepatan</strong>."
                    }
                ]
            }
        },
        principles: {
            title: "1.4.1.1.5 Prinsip-prinsip mesin",
            def_title: "Prinsip Kerja Mesin Diesel & Bensin",
            def_desc: "Prinsip kerja mesin torak diklasifikasikan menjadi siklus 2-tak dan 4-tak, dengan perbedaan kunci antara mesin diesel dan bensin.",
            four_stroke_title: "⚙️ Siklus Mesin 4-Tak (Empat Langkah)",
            four_stroke_steps: [
                { title: "1. Langkah Hisap", desc: "Piston turun, katup hisap terbuka. <strong>Diesel:</strong> Hanya udara masuk. <strong>Bensin:</strong> Campuran udara-bensin masuk." },
                { title: "2. Langkah Kompresi", desc: "Piston naik, katup tertutup, memampatkan isi silinder dan menaikkan suhunya." },
                { title: "3. Langkah Kerja", desc: "<strong>Diesel:</strong> Bahan bakar diinjeksikan ke udara panas & terbakar sendiri. <strong>Bensin:</strong> Busi menyalakan campuran udara-bensin. Ledakan mendorong piston turun." },
                { title: "4. Langkah Buang", desc: "Piston naik, katup buang terbuka, mendorong gas sisa keluar." }
            ],
            four_stroke_note: "Satu siklus kerja memerlukan dua putaran poros engkol (720°).",
            two_stroke_title: "⚙️ Siklus Mesin 2-Tak (Dua Langkah)",
            two_stroke_steps: [
                { title: "1. Langkah Naik (Kompresi)", desc: "Piston naik, memampatkan udara di atasnya sambil menarik campuran baru ke dalam crankcase di bawahnya." },
                { title: "2. Langkah Turun (Kerja & Bilas)", desc: "Pembakaran mendorong piston turun. Gerakan ini membuka port buang, lalu port bilas, memungkinkan campuran baru masuk dan mendorong gas sisa keluar (scavenging)." }
            ],
            two_stroke_note: "Satu siklus kerja memerlukan satu putaran poros engkol (360°).",
            details: {
                indicator_title: "Diagram Indikator & Pengukuran Tekanan",
                indicator_desc: "Diagram indikator menunjukkan hubungan tekanan dan volume di dalam silinder mesin. Meskipun tidak dapat digambar di sini, diagram ini penting untuk menganalisis kinerja mesin.",
                indicator_problems: "<strong>Masalah Pengambilan Diagram Indikator:</strong> Sulit didapatkan dari mesin kecepatan tinggi karena perubahan tekanan yang sangat cepat. Untuk mesin kecepatan rendah dan menengah, lebih mudah namun tetap memerlukan peralatan khusus.",
                peak_pressure: "<strong>Pengukuran Tekanan Puncak:</strong> Tekanan puncak sering diukur untuk memberikan indikasi daya dan kinerja mesin.",
                power_calc_title: "Perhitungan Daya Mesin Diesel",
                power_formula_intro: "Daya mesin diesel dapat dihitung menggunakan Mean Effective Pressure (m.e.p.) dan dimensi mesin:",
                power_formula: "Daya Indikasi (kW) = (m.e.p. × L × A × N × n) / (2 × 60 × 1000) untuk 4-tak, atau (m.e.p. × L × A × N × n) / (60 × 1000) untuk 2-tak",
                power_vars: [
                    "m.e.p. = Mean Effective Pressure (kPa)",
                    "L = Panjang langkah (meter)",
                    "A = Luas area piston (m²)",
                    "N = Jumlah silinder",
                    "n = RPM (putaran per menit)"
                ],
                compression_pressure_title: "Tekanan Kompresi & Maksimum Khas",
                compression_pressure_table: [
                    { type: "Low-Speed Engine", compression: "~100-120 bar", max_pressure: "~150-180 bar" },
                    { type: "Medium-Speed Engine", compression: "~120-140 bar", max_pressure: "~180-220 bar" },
                    { type: "High-Speed Engine", compression: "~140-160 bar", max_pressure: "~200-250 bar" }
                ],
                supercharging_title: "Supercharging (Pengisian Super)",
                supercharging_reason: "<strong>Alasan Supercharging:</strong> Untuk meningkatkan jumlah udara yang masuk ke silinder, sehingga lebih banyak bahan bakar dapat dibakar dan menghasilkan daya yang lebih tinggi dari ukuran mesin yang sama. Ini meningkatkan efisiensi dan daya spesifik.",
                supercharge_pressures: "<strong>Tekanan Supercharge Khas:</strong> Umumnya 1.5 - 4.0 bar di atas tekanan atmosfer.",
                supercharging_system: "<strong>Sistem Supercharging:</strong> Biasanya menggunakan turbocharger, yang terdiri dari turbin yang digerakkan oleh gas buang dan kompresor yang mengkompresi udara masuk. Udara terkompresi kemudian didinginkan oleh intercooler sebelum masuk ke silinder.",
                pv_mrt_title: "Efek Variasi P dan T (PV = mRT)",
                pv_mrt_desc: "Persamaan gas ideal (PV = mRT) menunjukkan bahwa untuk massa gas (m) dan konstanta gas (R) tertentu, tekanan (P) berbanding lurus dengan suhu (T) jika volume (V) konstan, dan sebaliknya. Dalam silinder mesin diesel, kompresi (penurunan V) meningkatkan P dan T, yang penting untuk pembakaran sendiri bahan bakar.",
                fuel_injection_title: "Injeksi Bahan Bakar",
                high_pressure_reason: "<strong>Mengapa Tekanan Tinggi Diperlukan:</strong> Tekanan injeksi yang tinggi (150-2000 bar) diperlukan untuk memastikan atomisasi bahan bakar yang sangat halus dan penetrasi yang cepat ke dalam udara terkompresi yang padat di dalam silinder. Ini penting untuk pencampuran yang baik dan pembakaran yang efisien.",
                hydraulic_injector_features: "<strong>Fitur Injektor Bahan Bakar Hidraulik:</strong> Terdiri dari nozel dengan lubang-lubang kecil, katup jarum (needle valve) yang dikontrol oleh tekanan bahan bakar, dan pegas. Tekanan bahan bakar yang cukup tinggi akan mengangkat katup jarum dan menyemprotkan bahan bakar.",
                energy_distribution_title: "Distribusi Energi dari Bahan Bakar",
                energy_distribution_list: [
                    "Kerja Bermanfaat (Output): ~40-50%",
                    "Panas ke Media Pendingin (Air/Minyak): ~20-30%",
                    "Energi yang Tertahan di Gas Buang: ~20-30%",
                    "Energi yang Diserap dalam Gesekan Mesin: ~5-10%",
                    "Energi yang Hilang Melalui Radiasi: ~1-2%"
                ],
                performance_values_title: "Nilai Khas Kinerja Mesin Diesel Propulsi Laut",
                performance_values_list: [
                    "Efisiensi Termal Rem (Brake Thermal Efficiency): ~45-55%",
                    "Efisiensi Mekanis (Mechanical Efficiency): ~85-95%",
                    "Konsumsi Bahan Bakar (Specific Fuel Consumption): ~160-180 g/kWh"
                ]
            }
        },
        construction: {
            title: "1.4.1.1.6 Konstruksi dasar",
            def_title: "Konstruksi Dasar Mesin Diesel",
            def_desc: "Struktur dasar mesin diesel terdiri dari bagian-bagian diam dan bagian-bagian bergerak yang bekerja sama menghasilkan daya.",
            stationary_title: "🔩 Bagian Diam (Stationary Parts)",
            stationary_parts: [
                "• Bedplate: Dasar mesin, menopang komponen berat seperti crankshaft.",
                "• Frame/A-frame: Struktur vertikal yang menghubungkan bedplate dengan blok silinder.",
                "• Cylinder Block: Menampung liner silinder dan jalur pendinginan.",
                "• Cylinder Head: Penutup silinder tempat katup dan injektor bahan bakar berada.",
            ],
            moving_title: "⚙️ Bagian Bergerak (Moving Parts)",
            moving_parts: [
                "• Piston: Bergerak naik-turun di dalam silinder, menerima tekanan dari pembakaran.",
                "• Connecting Rod: Menghubungkan piston dengan crankshaft.",
                "• Crankshaft: Mengubah gerakan linear piston menjadi gerakan rotasi.",
                "• Flywheel: Menyimpan energi kinetik untuk menjaga putaran mesin stabil.",
            ],
        },
        large_bore: {
            title: "1.4.1.1.6.a Detail mesin (dua langkah) bore besar",
            def_title: "Detail Mesin 2-Tak Bore Besar",
            def_desc: "Mesin ini dirancang untuk daya tinggi dan kecepatan rendah, umumnya sebagai mesin penggerak utama kapal besar.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Crosshead: Menghubungkan piston dengan connecting rod melalui piston rod, memisahkan gaya samping dari piston.",
                "• Scavenging Ports: Lubang pada liner silinder untuk masuknya udara bilas, dikontrol oleh gerakan piston.",
                "• Exhaust Valve (Katup Buang): Katup besar di tengah cylinder head untuk mengeluarkan gas buang, dikontrol secara hidraulis atau mekanis.",
                "• Piston Rod & Gland Box: Menghubungkan piston ke crosshead dan mencegah kebocoran minyak pelumas crankcase ke ruang pembakaran.",
                "• Separate Crankcase: Ruang terpisah antara crankcase dan silinder untuk mencegah kontaminasi minyak pelumas.",
            ],
            advantage: "Keunggulan: Daya besar, torsi tinggi pada RPM rendah, dan efisiensi termal yang sangat baik. Cocok untuk propulsi langsung (direct drive) ke baling-baling.",
        },
        medium_speed: {
            title: "1.4.1.1.6.b Mesin diesel (empat langkah) kecepatan sedang & tinggi",
            def_title: "Detail Mesin 4-Tak Kecepatan Menengah & Tinggi",
            def_desc: "Mesin ini digunakan sebagai mesin penggerak utama pada kapal yang lebih kecil atau sebagai mesin bantu (auxiliary engine) untuk generator listrik.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Trunk Piston: Piston yang juga berfungsi sebagai crosshead, menahan gaya samping dan gaya aksial.",
                "• Cylinder Head with Valves: Setiap silinder memiliki katup hisap (intake valve) dan katup buang (exhaust valve) yang dikontrol oleh mekanisme katup (camshaft).",
                "• Connecting Rod: Menghubungkan langsung trunk piston ke crankshaft.",
                "• Wet or Dry Sump: Menggunakan sistem pelumasan basah (wet sump) atau kering (dry sump), di mana minyak pelumas juga melumasi bearing crankshaft.",
                "• Geared Drive: Umumnya membutuhkan gearbox (transmisi) untuk menyesuaikan kecepatan mesin dengan kecepatan baling-baling.",
            ],
            advantage: "Keunggulan: Ukuran lebih kompak, bobot lebih ringan, dan fleksibilitas penggunaan. Cocok untuk mesin bantu atau propulsi dengan gearbox.",
        },
      },
    },
    learning: {
      title: "Tujuan Pembelajaran",
      objectives: [
        { title: "Siklus Mesin Kalor & Gas", desc: "Memahami prinsip siklus mesin kalor dan siklus gas ideal.", en_desc: "Understand heat-engine cycles and ideal gas cycles." },
        { title: "Atomisasi & Pembakaran Bahan Bakar", desc: "Mendeskripsikan proses atomisasi bahan bakar dan tahapan pembakaran pada mesin diesel.", en_desc: "Describe fuel atomization and combustion stages in diesel engines." },
        { title: "Jenis & Prinsip Mesin", desc: "Membedakan jenis dan prinsip kerja berbagai mesin diesel kapal.", en_desc: "Differentiate types and working principles of marine diesel engines." },
        { title: "Konstruksi Dasar", desc: "Mengenal konstruksi dasar mesin: dua langkah (bore besar) dan empat langkah (medium/high speed).", en_desc: "Identify basic construction of two-stroke and four-stroke engines." },
      ],
    },
    references: {
      title: "Sumber Referensi / References",
      intro: "Materi ini disusun berdasarkan referensi utama berikut:",
      list: [
        "IMO Model Course 7.04",
        "Pounder's Marine Diesel Engines (8th Edition)",
        "Basic Engineering Thermodynamics (Harlow) - 5th ed",
        "Motor Engineering Knowledge for Marine Engineers",
        "Introduction to Marine Engineering",
        "STCW 2010 Manila Amendment",
      ],
    },
    footer: {
      copyright: "© 2023 Marine Engineering. All Rights Reserved.",
    },
  },
  en: {
    header: {
      title: "Main Propulsion Engine",
      school: "Marine Engineering - SMKN 9 Pontianak",
      competence: "Competence Level",
      level: "Operational",
    },
    nav: {
      overview: "Overview",
      topics: "Topics",
      learning: "Learning Objectives",
      references: "References",
    },
    overview: {
      function: "Function",
      function_desc: "Marine Engineering at Operational Level",
      function_comp: "Competence: Operate Main and Auxiliary Machinery and Associated Control Systems",
      topic_focus: "Topic Focus",
      topic_focus_desc: "Basic construction and operation principles of machinery systems",
      topic_focus_engine: "(Marine Diesel Engine)",
    },
    topics: {
      title: "Unit & Sub-topics",
      unit: "1.4.1.1 Marine Diesel Engine",
      items: {
        heat_cycle: {
          title: "1.4.1.1.1 Heat-engine cycle",
          def_title: "Definition of Heat-Engine Cycle",
          def_desc: "A heat-engine cycle is a series of thermodynamic processes that repeatedly convert heat energy into mechanical work.",
          otto_title: "🔥 Otto Cycle (Gasoline)",
          otto_points: ["• Constant volume combustion", "• Compression ratio 8:1 - 12:1", "• Efficiency 25-30%"],
          diesel_title: "⚡ Diesel Cycle",
          diesel_points: ["• Constant pressure combustion", "• Compression ratio 14:1 - 23:1", "• Efficiency 35-45%"],
          important: "Important: Diesel engines are more efficient due to higher compression ratios and more controlled combustion.",
          details: {
            title: "Fundamental Principles of Heat-Engine Cycles (Simplified)",
            concepts: [
                {
                    title: "What is a Heat-Engine Cycle?",
                    desc: "Imagine a recipe that you repeat over and over. A heat-engine cycle is a series of steps (thermodynamic processes) that happen in a specific, repeating order to convert heat energy (from fuel) into motion (mechanical work)."
                },
                {
                    title: "Ideal vs. Real Cycles",
                    desc: "To understand engines, we use an 'ideal cycle' as a perfect model. Real-world engines ('practical cycles') are never this perfect due to factors like friction and heat loss, but the ideal model is crucial as a design baseline."
                },
                {
                    title: "The Main Steps in a Cycle",
                    desc: "A cycle typically consists of four basic processes: 1. Compression, 2. Heat Addition (combustion), 3. Expansion (power stroke), and 4. Heat Rejection (exhaust). These can occur at constant volume or constant pressure."
                },
                {
                    title: "The Working Fluid: The Energy Carrier",
                    desc: "All these processes happen to the 'working fluid'. In a diesel engine, this is the compressed air, and then the mixture of air and burning fuel. This fluid is what absorbs heat and pushes the piston to create power."
                },
                {
                    title: "The Main Goal: Maximum Efficiency",
                    desc: "The primary function of the cycle is to produce the most useful work (power) possible from every drop of fuel used. The more efficient the cycle, the less fuel is wasted."
                }
            ],
            formula_title: "Understanding Efficiency with Formulas",
            formula_intro: "Efficiency (symbolized by η) is key to measuring an engine's performance. These formulas help us understand how much heat energy is successfully converted into work.",
            work_formula: "W = Q1 - Q2",
            work_formula_desc: "Work (W) is the heat energy put in (Q1) minus the waste heat energy rejected (Q2). This is the energy that actually becomes power.",
            efficiency_formula: "Efficiency (η) = W / Q1",
            efficiency_formula_desc: "Efficiency is the ratio of the work produced (W) to the total heat energy supplied (Q1). Its value is always less than 100%.",
            application_note: "By understanding this principle, we can analyze why diesel engines have higher efficiency compared to gasoline engines."
          }
        },
        gas_cycle: {
          title: "1.4.1.1.2 Ideal gas cycle",
          def_title: "Definition of Ideal Gas Cycle",
          def_desc: "An ideal gas cycle is a thermodynamic cycle that uses a perfect (ideal) gas as its working fluid. It is a theoretical model that simplifies the behavior of real engines for analysis.",
          cycles_intro: "The following are key ideal gas cycles and the practical engines they model:",
          cycle_types: [
            { name: "Otto Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isochoric (constant volume) heat addition, adiabatic expansion, isochoric heat rejection.", engine_type: "Practical Engine: Spark-ignition reciprocating engine (gasoline engine).", max_vals: "Maximums: ~60 bar & ~2500°C." },
            { name: "Diesel Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isobaric (constant pressure) heat addition, adiabatic expansion, isochoric heat rejection.", engine_type: "Practical Engine: Compression-ignition reciprocating engine (diesel engine).", max_vals: "Maximums: ~120 bar & ~2000°C." },
            { name: "Dual Cycle", pv_diagram_desc: "Processes: A combination of Otto & Diesel. Heat addition occurs partly at constant volume and partly at constant pressure.", engine_type: "Practical Engine: An accurate model for modern, high-speed diesel engines.", max_vals: "Maximums: ~150 bar & ~2200°C." },
            { name: "Joule (Brayton) Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isobaric heat addition, adiabatic expansion, isobaric heat rejection.", engine_type: "Practical Engine: Gas turbine, jet engine.", max_vals: "Maximums: ~30 bar & ~1400°C." }
          ],
          diesel_focus_title: "Focus on the Diesel Cycle: P-V Diagram & Efficiency",
          pv_diagram_title: "📊 P-V (Pressure-Volume) Diagram for Ideal Diesel Cycle",
          pv_steps: [
            { title: "1→2: Adiabatic Compression", desc: "Air is compressed, raising its pressure and temperature." },
            { title: "2→3: Isobaric Heat Addition", desc: "Fuel is injected and combusts at constant pressure." },
            { title: "3→4: Adiabatic Expansion", desc: "Hot gas expands, pushing the piston (power stroke)." },
            { title: "4→1: Isochoric Heat Rejection", desc: "Heat is rejected at constant volume." }
          ],
          efficiency_title: "🔢 Thermal Efficiency Formula for Diesel Cycle",
          efficiency_formula: "η = 1 - (1/r^(γ-1)) * [(ρ^γ - 1)/(γ(ρ - 1))]",
          efficiency_vars: [
            "η = Thermal efficiency",
            "r = Compression ratio (V1/V2)",
            "ρ = Cut-off ratio (V3/V2)",
            "γ = Specific heat ratio (Cp/Cv)"
          ],
          acting_title: "Single-Acting vs. Double-Acting",
          acting_desc: "This term applies to reciprocating engines:",
          single_acting: "<strong>Single-Acting:</strong> The working fluid acts on only one side of the piston. Nearly all modern engines are single-acting.",
          double_acting: "<strong>Double-Acting:</strong> The working fluid acts alternately on both sides of the piston, producing a power stroke in each direction. Commonly found in steam engines or large compressors.",
          timing_diagram_title: "Valve Timing Diagram (Example for 4-Stroke Diesel)",
          timing_diagram_intro: "This diagram shows the crank angles at which valves open and close to optimize engine performance.",
          timing_events: [
            { event: "Intake Valve Opens (IVO)", angle: "10-20° Before TDC" },
            { event: "Intake Valve Closes (IVC)", angle: "30-40° After BDC" },
            { event: "Fuel Injection Starts", angle: "5-15° Before TDC" },
            { event: "Exhaust Valve Opens (EVO)", angle: "40-50° Before BDC" },
            { event: "Exhaust Valve Closes (EVC)", angle: "10-20° After TDC" }
          ],
          timing_note: "Note: The 'valve overlap' (intake and exhaust valves open simultaneously around TDC) helps purge exhaust gases (scavenging)."
        },
        combustion: {
            title: "1.4.1.1.3 Atomisasi & pembakaran bahan bakar diesel",
            def_title: "Fuel Atomization & Combustion",
            def_desc: "Proses pemecahan bahan bakar menjadi partikel-partikel kecil untuk pembakaran yang optimal.",
            atomization_process: "💧 Proses Atomisasi",
            atomization_steps: [
                { title: "Injeksi", desc: "Tekanan tinggi<br>150-2000 bar" },
                { title: "Atomisasi", desc: "Partikel 10-50 μm<br>Spray cone" },
                { title: "Pencampuran", desc: "Dengan udara panas<br>600-800°C" },
            ],
            combustion_stages: "🔥 Tahapan Pembakaran",
            stages: [
                { id: "1", title: "Ignition Delay:", desc: "Persiapan pembakaran (0.5-1.5 ms)" },
                { id: "2", title: "Rapid Combustion:", desc: "Pembakaran cepat (1-2 ms)" },
                { id: "3", title: "Controlled Combustion:", desc: "Pembakaran terkontrol (2-4 ms)" },
                { id: "4", title: "After Burning:", desc: "Pembakaran lanjutan (1-2 ms)" },
            ],
            factors_title: "⚙️ Faktor yang Mempengaruhi",
            factors_list1: ["• Tekanan injeksi bahan bakar", "• Temperatur udara kompresi", "• Kualitas atomisasi (ukuran droplet)"],
            factors_list2: ["• Timing injeksi", "• Turbulensi udara dalam silinder", "• Cetane number bahan bakar"],
            application: "Aplikasi Marine: Mesin kapal menggunakan Heavy Fuel Oil (HFO) yang memerlukan pemanasan dan atomisasi khusus untuk pembakaran optimal.",
            details: {
                process_title: "Proses Kimia & Energi Pembakaran",
                process_desc: "Pembakaran adalah reaksi kimia antara bahan bakar (hidrokarbon) dan oksigen dari udara. Reaksi ini melepaskan energi panas yang kemudian digunakan untuk melakukan kerja termodinamika.",
                cv_title: "Nilai Kalor (Calorific Value - CV)",
                cv_desc: "Panas yang dilepaskan saat satu unit zat terbakar. Untuk bahan bakar padat/cair, satuannya per massa (kJ/kg); untuk gas, per volume (kJ/m³).",
                composition_title: "Komposisi & Sifat Bahan Bakar Kapal",
                combustibles_title: "Unsur Mudah Terbakar Utama & Nilai Kalornya",
                combustibles: [
                    "Karbon (C): ~33.800 kJ/kg",
                    "Hidrogen (H): ~144.000 kJ/kg",
                    "Belerang (S): ~9.300 kJ/kg"
                ],
                undesirables_title: "Unsur yang Tidak Diinginkan",
                undesirables: [
                    "<strong>Belerang (S):</strong> Meskipun mudah terbakar, ia menghasilkan emisi SOx dan dapat membentuk asam korosif.",
                    "<strong>Natrium (Na) & Vanadium (V):</strong> Membentuk senyawa korosif pada suhu tinggi, menyebabkan 'korosi panas' pada komponen mesin."
                ],
                fuel_properties_title: "Sifat Khas Bahan Bakar & Udara",
                fuel_properties: [
                    "Komposisi Udara: ~21% Oksigen, ~79% Nitrogen (berdasarkan volume).",
                    "Nilai Kalor Khas Marine Diesel: ~42.700 kJ/kg."
                ],
                injector_title: "Detail Nozel Injektor Bahan Bakar",
                atomization_swirl_title: "Atomisasi, Swirl, dan Penetrasi",
                atomization_swirl_desc: "<strong>Atomisasi:</strong> Nozel injektor memaksa bahan bakar melalui lubang-lubang kecil bertekanan tinggi, memecahnya menjadi kabut halus. Ini meningkatkan luas permukaan untuk pencampuran dan penguapan yang cepat.<br/><br/><strong>Swirl & Penetrasi:</strong> 'Swirl' (pusaran) udara di dalam silinder membantu mencampur kabut bahan bakar secara merata. 'Penetrasi' adalah jarak semprotan bahan bakar. Keseimbangan yang tepat memastikan bahan bakar mencapai semua oksigen tanpa mengenai dinding silinder.",
                injector_care_title: "Perawatan Injektor",
                injector_care_desc: "Lubang nozel sangat presisi dan harus selalu bersih. Penyumbatan atau kerusakan menyebabkan atomisasi buruk, pembakaran tidak sempurna, deposit karbon, dan kerusakan mesin."
            }
        },
        engine_types: {
            title: "1.4.1.1.4 Jenis-jenis mesin",
            def_title: "Klasifikasi Mesin Diesel Kapal",
            def_desc: "Mesin diesel kapal diklasifikasikan berdasarkan kecepatan, ukuran, dan aplikasinya.",
            by_speed: "🚢 Berdasarkan Kecepatan",
            speeds: [
                { title: "Low Speed", rpm: "60-150 RPM", use: "Main Engine", type: "2-stroke", bore: "Bore: 260-980mm" },
                { title: "Medium Speed", rpm: "300-1000 RPM", use: "Main/Auxiliary", type: "4-stroke", bore: "Bore: 120-480mm" },
                { title: "High Speed", rpm: "1000-5000 RPM", use: "Auxiliary Engine", type: "4-stroke", bore: "Bore: 80-200mm" },
            ],
            by_app: "⚙️ Berdasarkan Aplikasi",
            apps: {
                main: { title: "Main Engine", points: ["• Propulsi utama kapal", "• Direct drive ke propeller", "• Power: 1000-100,000 HP", "• Crosshead atau Trunk piston"] },
                aux: { title: "Auxiliary Engine", points: ["• Generator listrik", "• Emergency power", "• Power: 100-5000 HP", "• Trunk piston design"] },
                dual: { title: "Dual Fuel Engine", points: ["• Gas + Marine Gas Oil", "• Eco-friendly operation", "• Lower emissions", "• LNG carriers"] },
                hybrid: { title: "Hybrid Engine", points: ["• Diesel + Electric motor", "• Battery backup", "• Fuel efficiency", "• Port operations"] },
            },
            manufacturers: "🏭 Manufacturer Populer",
            brands: [
                { name: "MAN B&W", type: "Low Speed" },
                { name: "Wärtsilä", type: "Medium Speed" },
                { name: "Caterpillar", type: "High Speed" },
                { name: "Mitsubishi", type: "All Types" },
            ],
            trend: "Trend Modern: Mesin diesel kapal modern menggunakan teknologi common rail, electronic control, dan sistem SCR untuk mengurangi emisi NOx dan SOx.",
            details: {
                title: "Wawasan Klasifikasi dan Konstruksi Rinci",
                intro: "Mesin diesel kapal secara umum dikategorikan berdasarkan diameter silinder (bore) dan kecepatan putarannya, yang menentukan konstruksi dan aplikasinya:",
                points: [
                    {
                        title: "Mesin Bore Besar vs. Mesin Kecil",
                        desc: "Mesin <strong>bore besar</strong> (umumnya kecepatan rendah) dilengkapi dengan <strong>batang torak (piston rod) dan kepala silang (crosshead)</strong>. Sebaliknya, mesin diesel yang lebih kecil (kecepatan menengah/tinggi) menggunakan <strong>piston jenis trunk (trunk piston)</strong> dan <strong>pena torak (gudgeon pin)</strong>."
                    },
                    {
                        title: "Aplikasi Berdasarkan Kecepatan",
                        desc: "Mesin <strong>kecepatan rendah</strong> hampir selalu terhubung langsung ke baling-baling untuk propulsi utama. Mesin <strong>kecepatan menengah dan tinggi</strong> sering digunakan sebagai penggerak langsung untuk generator listrik. Mesin kecepatan menengah (dan terkadang kecepatan tinggi) juga digunakan untuk propulsi utama, tetapi melalui <strong>gearbox pengurang kecepatan</strong>."
                    }
                ]
            }
        },
        principles: {
            title: "1.4.1.1.5 Prinsip-prinsip mesin",
            def_title: "Prinsip Kerja Mesin Diesel & Bensin",
            def_desc: "Prinsip kerja mesin torak diklasifikasikan menjadi siklus 2-tak dan 4-tak, dengan perbedaan kunci antara mesin diesel dan bensin.",
            four_stroke_title: "⚙️ Siklus Mesin 4-Tak (Empat Langkah)",
            four_stroke_steps: [
                { title: "1. Langkah Hisap", desc: "Piston turun, katup hisap terbuka. <strong>Diesel:</strong> Hanya udara masuk. <strong>Bensin:</strong> Campuran udara-bensin masuk." },
                { title: "2. Langkah Kompresi", desc: "Piston naik, katup tertutup, memampatkan isi silinder dan menaikkan suhunya." },
                { title: "3. Langkah Kerja", desc: "<strong>Diesel:</strong> Bahan bakar diinjeksikan ke udara panas & terbakar sendiri. <strong>Bensin:</strong> Busi menyalakan campuran udara-bensin. Ledakan mendorong piston turun." },
                { title: "4. Langkah Buang", desc: "Piston naik, katup buang terbuka, mendorong gas sisa keluar." }
            ],
            four_stroke_note: "Satu siklus kerja memerlukan dua putaran poros engkol (720°).",
            two_stroke_title: "⚙️ Siklus Mesin 2-Tak (Dua Langkah)",
            two_stroke_steps: [
                { title: "1. Langkah Naik (Kompresi)", desc: "Piston naik, memampatkan udara di atasnya sambil menarik campuran baru ke dalam crankcase di bawahnya." },
                { title: "2. Langkah Turun (Kerja & Bilas)", desc: "Pembakaran mendorong piston turun. Gerakan ini membuka port buang, lalu port bilas, memungkinkan campuran baru masuk dan mendorong gas sisa keluar (scavenging)." }
            ],
            two_stroke_note: "Satu siklus kerja memerlukan satu putaran poros engkol (360°).",
            details: {
                indicator_title: "Diagram Indikator & Pengukuran Tekanan",
                indicator_desc: "Diagram indikator menunjukkan hubungan tekanan dan volume di dalam silinder mesin. Meskipun tidak dapat digambar di sini, diagram ini penting untuk menganalisis kinerja mesin.",
                indicator_problems: "<strong>Masalah Pengambilan Diagram Indikator:</strong> Sulit didapatkan dari mesin kecepatan tinggi karena perubahan tekanan yang sangat cepat. Untuk mesin kecepatan rendah dan menengah, lebih mudah namun tetap memerlukan peralatan khusus.",
                peak_pressure: "<strong>Pengukuran Tekanan Puncak:</strong> Tekanan puncak sering diukur untuk memberikan indikasi daya dan kinerja mesin.",
                power_calc_title: "Perhitungan Daya Mesin Diesel",
                power_formula_intro: "Daya mesin diesel dapat dihitung menggunakan Mean Effective Pressure (m.e.p.) dan dimensi mesin:",
                power_formula: "Daya Indikasi (kW) = (m.e.p. × L × A × N × n) / (2 × 60 × 1000) untuk 4-tak, atau (m.e.p. × L × A × N × n) / (60 × 1000) untuk 2-tak",
                power_vars: [
                    "m.e.p. = Mean Effective Pressure (kPa)",
                    "L = Panjang langkah (meter)",
                    "A = Luas area piston (m²)",
                    "N = Jumlah silinder",
                    "n = RPM (putaran per menit)"
                ],
                compression_pressure_title: "Tekanan Kompresi & Maksimum Khas",
                compression_pressure_table: [
                    { type: "Low-Speed Engine", compression: "~100-120 bar", max_pressure: "~150-180 bar" },
                    { type: "Medium-Speed Engine", compression: "~120-140 bar", max_pressure: "~180-220 bar" },
                    { type: "High-Speed Engine", compression: "~140-160 bar", max_pressure: "~200-250 bar" }
                ],
                supercharging_title: "Supercharging (Pengisian Super)",
                supercharging_reason: "<strong>Alasan Supercharging:</strong> Untuk meningkatkan jumlah udara yang masuk ke silinder, sehingga lebih banyak bahan bakar dapat dibakar dan menghasilkan daya yang lebih tinggi dari ukuran mesin yang sama. Ini meningkatkan efisiensi dan daya spesifik.",
                supercharge_pressures: "<strong>Tekanan Supercharge Khas:</strong> Umumnya 1.5 - 4.0 bar di atas tekanan atmosfer.",
                supercharging_system: "<strong>Sistem Supercharging:</strong> Biasanya menggunakan turbocharger, yang terdiri dari turbin yang digerakkan oleh gas buang dan kompresor yang mengkompresi udara masuk. Udara terkompresi kemudian didinginkan oleh intercooler sebelum masuk ke silinder.",
                pv_mrt_title: "Efek Variasi P dan T (PV = mRT)",
                pv_mrt_desc: "Persamaan gas ideal (PV = mRT) menunjukkan bahwa untuk massa gas (m) dan konstanta gas (R) tertentu, tekanan (P) berbanding lurus dengan suhu (T) jika volume (V) konstan, dan sebaliknya. Dalam silinder mesin diesel, kompresi (penurunan V) meningkatkan P dan T, yang penting untuk pembakaran sendiri bahan bakar.",
                fuel_injection_title: "Injeksi Bahan Bakar",
                high_pressure_reason: "<strong>Mengapa Tekanan Tinggi Diperlukan:</strong> Tekanan injeksi yang tinggi (150-2000 bar) diperlukan untuk memastikan atomisasi bahan bakar yang sangat halus dan penetrasi yang cepat ke dalam udara terkompresi yang padat di dalam silinder. Ini penting untuk pencampuran yang baik dan pembakaran yang efisien.",
                hydraulic_injector_features: "<strong>Fitur Injektor Bahan Bakar Hidraulik:</strong> Terdiri dari nozel dengan lubang-lubang kecil, katup jarum (needle valve) yang dikontrol oleh tekanan bahan bakar, dan pegas. Tekanan bahan bakar yang cukup tinggi akan mengangkat katup jarum dan menyemprotkan bahan bakar.",
                energy_distribution_title: "Distribusi Energi dari Bahan Bakar",
                energy_distribution_list: [
                    "Kerja Bermanfaat (Output): ~40-50%",
                    "Panas ke Media Pendingin (Air/Minyak): ~20-30%",
                    "Energi yang Tertahan di Gas Buang: ~20-30%",
                    "Energi yang Diserap dalam Gesekan Mesin: ~5-10%",
                    "Energi yang Hilang Melalui Radiasi: ~1-2%"
                ],
                performance_values_title: "Nilai Khas Kinerja Mesin Diesel Propulsi Laut",
                performance_values_list: [
                    "Efisiensi Termal Rem (Brake Thermal Efficiency): ~45-55%",
                    "Efisiensi Mekanis (Mechanical Efficiency): ~85-95%",
                    "Konsumsi Bahan Bakar (Specific Fuel Consumption): ~160-180 g/kWh"
                ]
            }
        },
        construction: {
            title: "1.4.1.1.6 Konstruksi dasar",
            def_title: "Konstruksi Dasar Mesin Diesel",
            def_desc: "Struktur dasar mesin diesel terdiri dari bagian-bagian diam dan bagian-bagian bergerak yang bekerja sama menghasilkan daya.",
            stationary_title: "🔩 Bagian Diam (Stationary Parts)",
            stationary_parts: [
                "• Bedplate: Dasar mesin, menopang komponen berat seperti crankshaft.",
                "• Frame/A-frame: Struktur vertikal yang menghubungkan bedplate dengan blok silinder.",
                "• Cylinder Block: Menampung liner silinder dan jalur pendinginan.",
                "• Cylinder Head: Penutup silinder tempat katup dan injektor bahan bakar berada.",
            ],
            moving_title: "⚙️ Bagian Bergerak (Moving Parts)",
            moving_parts: [
                "• Piston: Bergerak naik-turun di dalam silinder, menerima tekanan dari pembakaran.",
                "• Connecting Rod: Menghubungkan piston dengan crankshaft.",
                "• Crankshaft: Mengubah gerakan linear piston menjadi gerakan rotasi.",
                "• Flywheel: Menyimpan energi kinetik untuk menjaga putaran mesin stabil.",
            ],
        },
        large_bore: {
            title: "1.4.1.1.6.a Detail mesin (dua langkah) bore besar",
            def_title: "Detail Mesin 2-Tak Bore Besar",
            def_desc: "Mesin ini dirancang untuk daya tinggi dan kecepatan rendah, umumnya sebagai mesin penggerak utama kapal besar.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Crosshead: Menghubungkan piston dengan connecting rod melalui piston rod, memisahkan gaya samping dari piston.",
                "• Scavenging Ports: Lubang pada liner silinder untuk masuknya udara bilas, dikontrol oleh gerakan piston.",
                "• Exhaust Valve (Katup Buang): Katup besar di tengah cylinder head untuk mengeluarkan gas buang, dikontrol secara hidraulis atau mekanis.",
                "• Piston Rod & Gland Box: Menghubungkan piston ke crosshead dan mencegah kebocoran minyak pelumas crankcase ke ruang pembakaran.",
                "• Separate Crankcase: Ruang terpisah antara crankcase dan silinder untuk mencegah kontaminasi minyak pelumas.",
            ],
            advantage: "Keunggulan: Daya besar, torsi tinggi pada RPM rendah, dan efisiensi termal yang sangat baik. Cocok untuk propulsi langsung (direct drive) ke baling-baling.",
        },
        medium_speed: {
            title: "1.4.1.1.6.b Mesin diesel (empat langkah) kecepatan sedang & tinggi",
            def_title: "Detail Mesin 4-Tak Kecepatan Menengah & Tinggi",
            def_desc: "Mesin ini digunakan sebagai mesin penggerak utama pada kapal yang lebih kecil atau sebagai mesin bantu (auxiliary engine) untuk generator listrik.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Trunk Piston: Piston yang juga berfungsi sebagai crosshead, menahan gaya samping dan gaya aksial.",
                "• Cylinder Head with Valves: Setiap silinder memiliki katup hisap (intake valve) dan katup buang (exhaust valve) yang dikontrol oleh mekanisme katup (camshaft).",
                "• Connecting Rod: Menghubungkan langsung trunk piston ke crankshaft.",
                "• Wet or Dry Sump: Menggunakan sistem pelumasan basah (wet sump) atau kering (dry sump), di mana minyak pelumas juga melumasi bearing crankshaft.",
                "• Geared Drive: Umumnya membutuhkan gearbox (transmisi) untuk menyesuaikan kecepatan mesin dengan kecepatan baling-baling.",
            ],
            advantage: "Keunggulan: Ukuran lebih kompak, bobot lebih ringan, dan fleksibilitas penggunaan. Cocok untuk mesin bantu atau propulsi dengan gearbox.",
        },
      },
    },
    learning: {
      title: "Tujuan Pembelajaran",
      objectives: [
        { title: "Siklus Mesin Kalor & Gas", desc: "Memahami prinsip siklus mesin kalor dan siklus gas ideal.", en_desc: "Understand heat-engine cycles and ideal gas cycles." },
        { title: "Atomisasi & Pembakaran Bahan Bakar", desc: "Mendeskripsikan proses atomisasi bahan bakar dan tahapan pembakaran pada mesin diesel.", en_desc: "Describe fuel atomization and combustion stages in diesel engines." },
        { title: "Jenis & Prinsip Mesin", desc: "Membedakan jenis dan prinsip kerja berbagai mesin diesel kapal.", en_desc: "Differentiate types and working principles of marine diesel engines." },
        { title: "Konstruksi Dasar", desc: "Mengenal konstruksi dasar mesin: dua langkah (bore besar) dan empat langkah (medium/high speed).", en_desc: "Identify basic construction of two-stroke and four-stroke engines." },
      ],
    },
    references: {
      title: "Sumber Referensi / References",
      intro: "Materi ini disusun berdasarkan referensi utama berikut:",
      list: [
        "IMO Model Course 7.04",
        "Pounder's Marine Diesel Engines (8th Edition)",
        "Basic Engineering Thermodynamics (Harlow) - 5th ed",
        "Motor Engineering Knowledge for Marine Engineers",
        "Introduction to Marine Engineering",
        "STCW 2010 Manila Amendment",
      ],
    },
    footer: {
      copyright: "© 2023 Marine Engineering. All Rights Reserved.",
    },
  },
  en: {
    header: {
      title: "Main Propulsion Engine",
      school: "Marine Engineering - SMKN 9 Pontianak",
      competence: "Competence Level",
      level: "Operational",
    },
    nav: {
      overview: "Overview",
      topics: "Topics",
      learning: "Learning Objectives",
      references: "References",
    },
    overview: {
      function: "Function",
      function_desc: "Marine Engineering at Operational Level",
      function_comp: "Competence: Operate Main and Auxiliary Machinery and Associated Control Systems",
      topic_focus: "Topic Focus",
      topic_focus_desc: "Basic construction and operation principles of machinery systems",
      topic_focus_engine: "(Marine Diesel Engine)",
    },
    topics: {
      title: "Unit & Sub-topics",
      unit: "1.4.1.1 Marine Diesel Engine",
      items: {
        heat_cycle: {
          title: "1.4.1.1.1 Heat-engine cycle",
          def_title: "Definition of Heat-Engine Cycle",
          def_desc: "A heat-engine cycle is a series of thermodynamic processes that repeatedly convert heat energy into mechanical work.",
          otto_title: "🔥 Otto Cycle (Gasoline)",
          otto_points: ["• Constant volume combustion", "• Compression ratio 8:1 - 12:1", "• Efficiency 25-30%"],
          diesel_title: "⚡ Diesel Cycle",
          diesel_points: ["• Constant pressure combustion", "• Compression ratio 14:1 - 23:1", "• Efficiency 35-45%"],
          important: "Important: Diesel engines are more efficient due to higher compression ratios and more controlled combustion.",
          details: {
            title: "Fundamental Principles of Heat-Engine Cycles (Simplified)",
            concepts: [
                {
                    title: "What is a Heat-Engine Cycle?",
                    desc: "Imagine a recipe that you repeat over and over. A heat-engine cycle is a series of steps (thermodynamic processes) that happen in a specific, repeating order to convert heat energy (from fuel) into motion (mechanical work)."
                },
                {
                    title: "Ideal vs. Real Cycles",
                    desc: "To understand engines, we use an 'ideal cycle' as a perfect model. Real-world engines ('practical cycles') are never this perfect due to factors like friction and heat loss, but the ideal model is crucial as a design baseline."
                },
                {
                    title: "The Main Steps in a Cycle",
                    desc: "A cycle typically consists of four basic processes: 1. Compression, 2. Heat Addition (combustion), 3. Expansion (power stroke), and 4. Heat Rejection (exhaust). These can occur at constant volume or constant pressure."
                },
                {
                    title: "The Working Fluid: The Energy Carrier",
                    desc: "All these processes happen to the 'working fluid'. In a diesel engine, this is the compressed air, and then the mixture of air and burning fuel. This fluid is what absorbs heat and pushes the piston to create power."
                },
                {
                    title: "The Main Goal: Maximum Efficiency",
                    desc: "The primary function of the cycle is to produce the most useful work (power) possible from every drop of fuel used. The more efficient the cycle, the less fuel is wasted."
                }
            ],
            formula_title: "Understanding Efficiency with Formulas",
            formula_intro: "Efficiency (symbolized by η) is key to measuring an engine's performance. These formulas help us understand how much heat energy is successfully converted into work.",
            work_formula: "W = Q1 - Q2",
            work_formula_desc: "Work (W) is the heat energy put in (Q1) minus the waste heat energy rejected (Q2). This is the energy that actually becomes power.",
            efficiency_formula: "Efficiency (η) = W / Q1",
            efficiency_formula_desc: "Efficiency is the ratio of the work produced (W) to the total heat energy supplied (Q1). Its value is always less than 100%.",
            application_note: "By understanding this principle, we can analyze why diesel engines have higher efficiency compared to gasoline engines."
          }
        },
        gas_cycle: {
          title: "1.4.1.1.2 Ideal gas cycle",
          def_title: "Definition of Ideal Gas Cycle",
          def_desc: "An ideal gas cycle is a thermodynamic cycle that uses a perfect (ideal) gas as its working fluid. It is a theoretical model that simplifies the behavior of real engines for analysis.",
          cycles_intro: "The following are key ideal gas cycles and the practical engines they model:",
          cycle_types: [
            { name: "Otto Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isochoric (constant volume) heat addition, adiabatic expansion, isochoric heat rejection.", engine_type: "Practical Engine: Spark-ignition reciprocating engine (gasoline engine).", max_vals: "Maximums: ~60 bar & ~2500°C." },
            { name: "Diesel Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isobaric (constant pressure) heat addition, adiabatic expansion, isochoric heat rejection.", engine_type: "Practical Engine: Compression-ignition reciprocating engine (diesel engine).", max_vals: "Maximums: ~120 bar & ~2000°C." },
            { name: "Dual Cycle", pv_diagram_desc: "Processes: A combination of Otto & Diesel. Heat addition occurs partly at constant volume and partly at constant pressure.", engine_type: "Practical Engine: An accurate model for modern, high-speed diesel engines.", max_vals: "Maximums: ~150 bar & ~2200°C." },
            { name: "Joule (Brayton) Cycle", pv_diagram_desc: "Processes: Adiabatic compression, isobaric heat addition, adiabatic expansion, isobaric heat rejection.", engine_type: "Practical Engine: Gas turbine, jet engine.", max_vals: "Maximums: ~30 bar & ~1400°C." }
          ],
          diesel_focus_title: "Focus on the Diesel Cycle: P-V Diagram & Efficiency",
          pv_diagram_title: "📊 P-V (Pressure-Volume) Diagram for Ideal Diesel Cycle",
          pv_steps: [
            { title: "1→2: Adiabatic Compression", desc: "Air is compressed, raising its pressure and temperature." },
            { title: "2→3: Isobaric Heat Addition", desc: "Fuel is injected and combusts at constant pressure." },
            { title: "3→4: Adiabatic Expansion", desc: "Hot gas expands, pushing the piston (power stroke)." },
            { title: "4→1: Isochoric Heat Rejection", desc: "Heat is rejected at constant volume." }
          ],
          efficiency_title: "🔢 Thermal Efficiency Formula for Diesel Cycle",
          efficiency_formula: "η = 1 - (1/r^(γ-1)) * [(ρ^γ - 1)/(γ(ρ - 1))]",
          efficiency_vars: [
            "η = Thermal efficiency",
            "r = Compression ratio (V1/V2)",
            "ρ = Cut-off ratio (V3/V2)",
            "γ = Specific heat ratio (Cp/Cv)"
          ],
          acting_title: "Single-Acting vs. Double-Acting",
          acting_desc: "This term applies to reciprocating engines:",
          single_acting: "<strong>Single-Acting:</strong> The working fluid acts on only one side of the piston. Nearly all modern engines are single-acting.",
          double_acting: "<strong>Double-Acting:</strong> The working fluid acts alternately on both sides of the piston, producing a power stroke in each direction. Commonly found in steam engines or large compressors.",
          timing_diagram_title: "Valve Timing Diagram (Example for 4-Stroke Diesel)",
          timing_diagram_intro: "This diagram shows the crank angles at which valves open and close to optimize engine performance.",
          timing_events: [
            { event: "Intake Valve Opens (IVO)", angle: "10-20° Before TDC" },
            { event: "Intake Valve Closes (IVC)", angle: "30-40° After BDC" },
            { event: "Fuel Injection Starts", angle: "5-15° Before TDC" },
            { event: "Exhaust Valve Opens (EVO)", angle: "40-50° Before BDC" },
            { event: "Exhaust Valve Closes (EVC)", angle: "10-20° After TDC" }
          ],
          timing_note: "Note: The 'valve overlap' (intake and exhaust valves open simultaneously around TDC) helps purge exhaust gases (scavenging)."
        },
        combustion: {
            title: "1.4.1.1.3 Diesel engine fuel atomization & combustion",
            def_title: "Fuel Atomization & Combustion",
            def_desc: "The process of breaking down fuel into fine particles for optimal combustion.",
            atomization_process: "💧 Atomization Process",
            atomization_steps: [
                { title: "Injeksi", desc: "Tekanan tinggi<br>150-2000 bar" },
                { title: "Atomisasi", desc: "Partikel 10-50 μm<br>Spray cone" },
                { title: "Pencampuran", desc: "Dengan udara panas<br>600-800°C" },
            ],
            combustion_stages: "🔥 Tahapan Pembakaran",
            stages: [
                { id: "1", title: "Ignition Delay:", desc: "Persiapan pembakaran (0.5-1.5 ms)" },
                { id: "2", title: "Rapid Combustion:", desc: "Pembakaran cepat (1-2 ms)" },
                { id: "3", title: "Controlled Combustion:", desc: "Pembakaran terkontrol (2-4 ms)" },
                { id: "4", title: "After Burning:", desc: "Pembakaran lanjutan (1-2 ms)" },
            ],
            factors_title: "⚙️ Faktor yang Mempengaruhi",
            factors_list1: ["• Tekanan injeksi bahan bakar", "• Temperatur udara kompresi", "• Kualitas atomisasi (ukuran droplet)"],
            factors_list2: ["• Timing injeksi", "• Turbulensi udara dalam silinder", "• Cetane number bahan bakar"],
            application: "Aplikasi Marine: Mesin kapal menggunakan Heavy Fuel Oil (HFO) yang memerlukan pemanasan dan atomisasi khusus untuk pembakaran optimal.",
            details: {
                process_title: "Chemical Process & Energy of Combustion",
                process_desc: "Pembakaran adalah reaksi kimia antara bahan bakar (hidrokarbon) dan oksigen dari udara. Reaksi ini melepaskan energi panas yang kemudian digunakan untuk melakukan kerja termodinamika.",
                cv_title: "Nilai Kalor (Calorific Value - CV)",
                cv_desc: "Panas yang dilepaskan saat satu unit zat terbakar. Untuk bahan bakar padat/cair, satuannya per massa (kJ/kg); untuk gas, per volume (kJ/m³).",
                composition_title: "Komposisi & Sifat Bahan Bakar Kapal",
                combustibles_title: "Unsur Mudah Terbakar Utama & Nilai Kalornya",
                combustibles: [
                    "Karbon (C): ~33.800 kJ/kg",
                    "Hidrogen (H): ~144.000 kJ/kg",
                    "Belerang (S): ~9.300 kJ/kg"
                ],
                undesirables_title: "Unsur yang Tidak Diinginkan",
                undesirables: [
                    "<strong>Belerang (S):</strong> Meskipun mudah terbakar, ia menghasilkan emisi SOx dan dapat membentuk asam korosif.",
                    "<strong>Natrium (Na) & Vanadium (V):</strong> Membentuk senyawa korosif pada suhu tinggi, menyebabkan 'korosi panas' pada komponen mesin."
                ],
                fuel_properties_title: "Sifat Khas Bahan Bakar & Udara",
                fuel_properties: [
                    "Komposisi Udara: ~21% Oksigen, ~79% Nitrogen (berdasarkan volume).",
                    "Nilai Kalor Khas Marine Diesel: ~42.700 kJ/kg."
                ],
                injector_title: "Detail Nozel Injektor Bahan Bakar",
                atomization_swirl_title: "Atomisasi, Swirl, dan Penetrasi",
                atomization_swirl_desc: "<strong>Atomisasi:</strong> Nozel injektor memaksa bahan bakar melalui lubang-lubang kecil bertekanan tinggi, memecahnya menjadi kabut halus. Ini meningkatkan luas permukaan untuk pencampuran dan penguapan yang cepat.<br/><br/><strong>Swirl & Penetrasi:</strong> 'Swirl' (pusaran) udara di dalam silinder membantu mencampur kabut bahan bakar secara merata. 'Penetrasi' adalah jarak semprotan bahan bakar. Keseimbangan yang tepat memastikan bahan bakar mencapai semua oksigen tanpa mengenai dinding silinder.",
                injector_care_title: "Perawatan Injektor",
                injector_care_desc: "Lubang nozel sangat presisi dan harus selalu bersih. Penyumbatan atau kerusakan menyebabkan atomisasi buruk, pembakaran tidak sempurna, deposit karbon, dan kerusakan mesin."
            }
        },
        engine_types: {
            title: "1.4.1.1.4 Jenis-jenis mesin",
            def_title: "Klasifikasi Mesin Diesel Kapal",
            def_desc: "Mesin diesel kapal diklasifikasikan berdasarkan kecepatan, ukuran, dan aplikasinya.",
            by_speed: "🚢 Berdasarkan Kecepatan",
            speeds: [
                { title: "Low Speed", rpm: "60-150 RPM", use: "Main Engine", type: "2-stroke", bore: "Bore: 260-980mm" },
                { title: "Medium Speed", rpm: "300-1000 RPM", use: "Main/Auxiliary", type: "4-stroke", bore: "Bore: 120-480mm" },
                { title: "High Speed", rpm: "1000-5000 RPM", use: "Auxiliary Engine", type: "4-stroke", bore: "Bore: 80-200mm" },
            ],
            by_app: "⚙️ Berdasarkan Aplikasi",
            apps: {
                main: { title: "Main Engine", points: ["• Propulsi utama kapal", "• Direct drive ke propeller", "• Power: 1000-100,000 HP", "• Crosshead atau Trunk piston"] },
                aux: { title: "Auxiliary Engine", points: ["• Generator listrik", "• Emergency power", "• Power: 100-5000 HP", "• Trunk piston design"] },
                dual: { title: "Dual Fuel Engine", points: ["• Gas + Marine Gas Oil", "• Eco-friendly operation", "• Lower emissions", "• LNG carriers"] },
                hybrid: { title: "Hybrid Engine", points: ["• Diesel + Electric motor", "• Battery backup", "• Fuel efficiency", "• Port operations"] },
            },
            manufacturers: "🏭 Manufacturer Populer",
            brands: [
                { name: "MAN B&W", type: "Low Speed" },
                { name: "Wärtsilä", type: "Medium Speed" },
                { name: "Caterpillar", type: "High Speed" },
                { name: "Mitsubishi", type: "All Types" },
            ],
            trend: "Trend Modern: Mesin diesel kapal modern menggunakan teknologi common rail, electronic control, dan sistem SCR untuk mengurangi emisi NOx dan SOx.",
            details: {
                title: "Wawasan Klasifikasi dan Konstruksi Rinci",
                intro: "Mesin diesel kapal secara umum dikategorikan berdasarkan diameter silinder (bore) dan kecepatan putarannya, yang menentukan konstruksi dan aplikasinya:",
                points: [
                    {
                        title: "Mesin Bore Besar vs. Mesin Kecil",
                        desc: "Mesin <strong>bore besar</strong> (umumnya kecepatan rendah) dilengkapi dengan <strong>batang torak (piston rod) dan kepala silang (crosshead)</strong>. Sebaliknya, mesin diesel yang lebih kecil (kecepatan menengah/tinggi) menggunakan <strong>piston jenis trunk (trunk piston)</strong> dan <strong>pena torak (gudgeon pin)</strong>."
                    },
                    {
                        title: "Aplikasi Berdasarkan Kecepatan",
                        desc: "Mesin <strong>kecepatan rendah</strong> hampir selalu terhubung langsung ke baling-baling untuk propulsi utama. Mesin <strong>kecepatan menengah dan tinggi</strong> sering digunakan sebagai penggerak langsung untuk generator listrik. Mesin kecepatan menengah (dan terkadang kecepatan tinggi) juga digunakan untuk propulsi utama, tetapi melalui <strong>gearbox pengurang kecepatan</strong>."
                    }
                ]
            }
        },
        principles: {
            title: "1.4.1.1.5 Prinsip-prinsip mesin",
            def_title: "Prinsip Kerja Mesin Diesel & Bensin",
            def_desc: "Prinsip kerja mesin torak diklasifikasikan menjadi siklus 2-tak dan 4-tak, dengan perbedaan kunci antara mesin diesel dan bensin.",
            four_stroke_title: "⚙️ Siklus Mesin 4-Tak (Empat Langkah)",
            four_stroke_steps: [
                { title: "1. Langkah Hisap", desc: "Piston turun, katup hisap terbuka. <strong>Diesel:</strong> Hanya udara masuk. <strong>Bensin:</strong> Campuran udara-bensin masuk." },
                { title: "2. Langkah Kompresi", desc: "Piston naik, katup tertutup, memampatkan isi silinder dan menaikkan suhunya." },
                { title: "3. Langkah Kerja", desc: "<strong>Diesel:</strong> Bahan bakar diinjeksikan ke udara panas & terbakar sendiri. <strong>Bensin:</strong> Busi menyalakan campuran udara-bensin. Ledakan mendorong piston turun." },
                { title: "4. Langkah Buang", desc: "Piston naik, katup buang terbuka, mendorong gas sisa keluar." }
            ],
            four_stroke_note: "Satu siklus kerja memerlukan dua putaran poros engkol (720°).",
            two_stroke_title: "⚙️ Siklus Mesin 2-Tak (Dua Langkah)",
            two_stroke_steps: [
                { title: "1. Langkah Naik (Kompresi)", desc: "Piston naik, memampatkan udara di atasnya sambil menarik campuran baru ke dalam crankcase di bawahnya." },
                { title: "2. Langkah Turun (Kerja & Bilas)", desc: "Pembakaran mendorong piston turun. Gerakan ini membuka port buang, lalu port bilas, memungkinkan campuran baru masuk dan mendorong gas sisa keluar (scavenging)." }
            ],
            two_stroke_note: "Satu siklus kerja memerlukan satu putaran poros engkol (360°).",
            details: {
                indicator_title: "Diagram Indikator & Pengukuran Tekanan",
                indicator_desc: "Diagram indikator menunjukkan hubungan tekanan dan volume di dalam silinder mesin. Meskipun tidak dapat digambar di sini, diagram ini penting untuk menganalisis kinerja mesin.",
                indicator_problems: "<strong>Masalah Pengambilan Diagram Indikator:</strong> Sulit didapatkan dari mesin kecepatan tinggi karena perubahan tekanan yang sangat cepat. Untuk mesin kecepatan rendah dan menengah, lebih mudah namun tetap memerlukan peralatan khusus.",
                peak_pressure: "<strong>Pengukuran Tekanan Puncak:</strong> Tekanan puncak sering diukur untuk memberikan indikasi daya dan kinerja mesin.",
                power_calc_title: "Perhitungan Daya Mesin Diesel",
                power_formula_intro: "Daya mesin diesel dapat dihitung menggunakan Mean Effective Pressure (m.e.p.) dan dimensi mesin:",
                power_formula: "Daya Indikasi (kW) = (m.e.p. × L × A × N × n) / (2 × 60 × 1000) untuk 4-tak, atau (m.e.p. × L × A × N × n) / (60 × 1000) untuk 2-tak",
                power_vars: [
                    "m.e.p. = Mean Effective Pressure (kPa)",
                    "L = Panjang langkah (meter)",
                    "A = Luas area piston (m²)",
                    "N = Jumlah silinder",
                    "n = RPM (putaran per menit)"
                ],
                compression_pressure_title: "Tekanan Kompresi & Maksimum Khas",
                compression_pressure_table: [
                    { type: "Low-Speed Engine", compression: "~100-120 bar", max_pressure: "~150-180 bar" },
                    { type: "Medium-Speed Engine", compression: "~120-140 bar", max_pressure: "~180-220 bar" },
                    { type: "High-Speed Engine", compression: "~140-160 bar", max_pressure: "~200-250 bar" }
                ],
                supercharging_title: "Supercharging (Pengisian Super)",
                supercharging_reason: "<strong>Alasan Supercharging:</strong> Untuk meningkatkan jumlah udara yang masuk ke silinder, sehingga lebih banyak bahan bakar dapat dibakar dan menghasilkan daya yang lebih tinggi dari ukuran mesin yang sama. Ini meningkatkan efisiensi dan daya spesifik.",
                supercharge_pressures: "<strong>Tekanan Supercharge Khas:</strong> Umumnya 1.5 - 4.0 bar di atas tekanan atmosfer.",
                supercharging_system: "<strong>Sistem Supercharging:</strong> Biasanya menggunakan turbocharger, yang terdiri dari turbin yang digerakkan oleh gas buang dan kompresor yang mengkompresi udara masuk. Udara terkompresi kemudian didinginkan oleh intercooler sebelum masuk ke silinder.",
                pv_mrt_title: "Efek Variasi P dan T (PV = mRT)",
                pv_mrt_desc: "Persamaan gas ideal (PV = mRT) menunjukkan bahwa untuk massa gas (m) dan konstanta gas (R) tertentu, tekanan (P) berbanding lurus dengan suhu (T) jika volume (V) konstan, dan sebaliknya. Dalam silinder mesin diesel, kompresi (penurunan V) meningkatkan P dan T, yang penting untuk pembakaran sendiri bahan bakar.",
                fuel_injection_title: "Injeksi Bahan Bakar",
                high_pressure_reason: "<strong>Mengapa Tekanan Tinggi Diperlukan:</strong> Tekanan injeksi yang tinggi (150-2000 bar) diperlukan untuk memastikan atomisasi bahan bakar yang sangat halus dan penetrasi yang cepat ke dalam udara terkompresi yang padat di dalam silinder. Ini penting untuk pencampuran yang baik dan pembakaran yang efisien.",
                hydraulic_injector_features: "<strong>Fitur Injektor Bahan Bakar Hidraulik:</strong> Terdiri dari nozel dengan lubang-lubang kecil, katup jarum (needle valve) yang dikontrol oleh tekanan bahan bakar, dan pegas. Tekanan bahan bakar yang cukup tinggi akan mengangkat katup jarum dan menyemprotkan bahan bakar.",
                energy_distribution_title: "Distribusi Energi dari Bahan Bakar",
                energy_distribution_list: [
                    "Kerja Bermanfaat (Output): ~40-50%",
                    "Panas ke Media Pendingin (Air/Minyak): ~20-30%",
                    "Energi yang Tertahan di Gas Buang: ~20-30%",
                    "Energi yang Diserap dalam Gesekan Mesin: ~5-10%",
                    "Energi yang Hilang Melalui Radiasi: ~1-2%"
                ],
                performance_values_title: "Nilai Khas Kinerja Mesin Diesel Propulsi Laut",
                performance_values_list: [
                    "Efisiensi Termal Rem (Brake Thermal Efficiency): ~45-55%",
                    "Efisiensi Mekanis (Mechanical Efficiency): ~85-95%",
                    "Konsumsi Bahan Bakar (Specific Fuel Consumption): ~160-180 g/kWh"
                ]
            }
        },
        construction: {
            title: "1.4.1.1.6 Konstruksi dasar",
            def_title: "Konstruksi Dasar Mesin Diesel",
            def_desc: "Struktur dasar mesin diesel terdiri dari bagian-bagian diam dan bagian-bagian bergerak yang bekerja sama menghasilkan daya.",
            stationary_title: "🔩 Bagian Diam (Stationary Parts)",
            stationary_parts: [
                "• Bedplate: Dasar mesin, menopang komponen berat seperti crankshaft.",
                "• Frame/A-frame: Struktur vertikal yang menghubungkan bedplate dengan blok silinder.",
                "• Cylinder Block: Menampung liner silinder dan jalur pendinginan.",
                "• Cylinder Head: Penutup silinder tempat katup dan injektor bahan bakar berada.",
            ],
            moving_title: "⚙️ Bagian Bergerak (Moving Parts)",
            moving_parts: [
                "• Piston: Bergerak naik-turun di dalam silinder, menerima tekanan dari pembakaran.",
                "• Connecting Rod: Menghubungkan piston dengan crankshaft.",
                "• Crankshaft: Mengubah gerakan linear piston menjadi gerakan rotasi.",
                "• Flywheel: Menyimpan energi kinetik untuk menjaga putaran mesin stabil.",
            ],
        },
        large_bore: {
            title: "1.4.1.1.6.a Detail mesin (dua langkah) bore besar",
            def_title: "Detail Mesin 2-Tak Bore Besar",
            def_desc: "Mesin ini dirancang untuk daya tinggi dan kecepatan rendah, umumnya sebagai mesin penggerak utama kapal besar.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Crosshead: Menghubungkan piston dengan connecting rod melalui piston rod, memisahkan gaya samping dari piston.",
                "• Scavenging Ports: Lubang pada liner silinder untuk masuknya udara bilas, dikontrol oleh gerakan piston.",
                "• Exhaust Valve (Katup Buang): Katup besar di tengah cylinder head untuk mengeluarkan gas buang, dikontrol secara hidraulis atau mekanis.",
                "• Piston Rod & Gland Box: Menghubungkan piston ke crosshead dan mencegah kebocoran minyak pelumas crankcase ke ruang pembakaran.",
                "• Separate Crankcase: Ruang terpisah antara crankcase dan silinder untuk mencegah kontaminasi minyak pelumas.",
            ],
            advantage: "Keunggulan: Daya besar, torsi tinggi pada RPM rendah, dan efisiensi termal yang sangat baik. Cocok untuk propulsi langsung (direct drive) ke baling-baling.",
        },
        medium_speed: {
            title: "1.4.1.1.6.b Mesin diesel (empat langkah) kecepatan sedang & tinggi",
            def_title: "Detail Mesin 4-Tak Kecepatan Menengah & Tinggi",
            def_desc: "Mesin ini digunakan sebagai mesin penggerak utama pada kapal yang lebih kecil atau sebagai mesin bantu (auxiliary engine) untuk generator listrik.",
            features_title: "🏗️ Fitur Konstruksi Utama",
            features: [
                "• Trunk Piston: Piston yang juga berfungsi sebagai crosshead, menahan gaya samping dan gaya aksial.",
                "• Cylinder Head with Valves: Setiap silinder memiliki katup hisap (intake valve) dan katup buang (exhaust valve) yang dikontrol oleh mekanisme katup (camshaft).",
                "• Connecting Rod: Menghubungkan langsung trunk piston ke crankshaft.",
                "• Wet or Dry Sump: Menggunakan sistem pelumasan basah (wet sump) atau kering (dry sump), di mana minyak pelumas juga melumasi bearing crankshaft.",
                "• Geared Drive: Umumnya membutuhkan gearbox (transmisi) untuk menyesuaikan kecepatan mesin dengan kecepatan baling-baling.",
            ],
            advantage: "Keunggulan: Ukuran lebih kompak, bobot lebih ringan, dan fleksibilitas penggunaan. Cocok untuk mesin bantu atau propulsi dengan gearbox.",
        },
      },
    },
    learning: {
      title: "Tujuan Pembelajaran",
      objectives: [
        { title: "Siklus Mesin Kalor & Gas", desc: "Memahami prinsip siklus mesin kalor dan siklus gas ideal.", en_desc: "Understand heat-engine cycles and ideal gas cycles." },
        { title: "Atomisasi & Pembakaran Bahan Bakar", desc: "Mendeskripsikan proses atomisasi bahan bakar dan tahapan pembakaran pada mesin diesel.", en_desc: "Describe fuel atomization and combustion stages in diesel engines." },
        { title: "Jenis & Prinsip Mesin", desc: "Membedakan jenis dan prinsip kerja berbagai mesin diesel kapal.", en_desc: "Differentiate types and working principles of marine diesel engines." },
        { title: "Konstruksi Dasar", desc: "Mengenal konstruksi dasar mesin: dua langkah (bore besar) dan empat langkah (medium/high speed).", en_desc: "Identify basic construction of two-stroke and four-stroke engines." },
      ],
    },
    references: {
      title: "Sumber Referensi / References",
      intro: "Materi ini disusun berdasarkan referensi utama berikut:",
      list: [
        "IMO Model Course 7.04",
        "Pounder's Marine Diesel Engines (8th Edition)",
        "Basic Engineering Thermodynamics (Harlow) - 5th ed",
        "Motor Engineering Knowledge for Marine Engineers",
        "Introduction to Marine Engineering",
        "STCW 2010 Manila Amendment",
      ],
    },
    footer: {
      copyright: "© 2023 Marine Engineering. All Rights Reserved.",
    },
  },
};

type Language = "id" | "en";
type Section = "overview" | "topics" | "learning" | "references";

const TopicItem: FC<{
  topicId: string;
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: ReactNode;
  className?: string;
}> = ({ topicId, title, isExpanded, onToggle, children, className }) => (
  <div className={cn("p-3 rounded-lg border border-gray-200 transition-all duration-200 ease-in-out", className)}>
    <div
      className="flex items-center justify-between cursor-pointer"
      onClick={onToggle}
    >
      <span className="font-medium text-gray-700">{title}</span>
      <ChevronRight
        className={cn("w-5 h-5 text-gray-400 transform transition-transform", {
          "rotate-90": isExpanded,
        })}
      />
    </div>
    {isExpanded && <div className="topic-content mt-3">{children}</div>}
  </div>
);

const MarineEngineeringPage = () => {
  const [lang, setLang] = useState<Language>("id");
  const [activeSection, setActiveSection] = useState<Section>("overview");
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());

  const t = translations[lang];

  const toggleLanguage = () => setLang(lang === "id" ? "en" : "id");

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(topicId)) {
        newSet.delete(topicId);
      } else {
        newSet.add(topicId);
      }
      return newSet;
    });
  };

  const NavButton: FC<{ sectionId: Section; children: ReactNode }> = ({ sectionId, children }) => (
    <button
      onClick={() => setActiveSection(sectionId)}
      className={cn(
        "py-4 px-2 border-b-2 font-medium",
        activeSection === sectionId
          ? "border-blue-500 text-blue-600"
          : "border-transparent text-gray-500 hover:text-blue-600"
      )}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-gray-50 font-sans w-full max-w-full p-0 text-left">
      <header className="text-white shadow-lg bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-500">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold">{t.header.title}</h1>
                <p className="text-blue-100">{t.header.school}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
                <div className="text-right">
                    <p className="text-sm text-blue-100">{t.header.competence}</p>
                    <p className="font-semibold">{t.header.level}</p>
                </div>
                <Button onClick={toggleLanguage} variant="secondary" size="sm">
                    {lang === 'id' ? 'EN' : 'ID'}
                </Button>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6">
          <div className="flex space-x-8">
            <NavButton sectionId="overview">{t.nav.overview}</NavButton>
            <NavButton sectionId="topics">{t.nav.topics}</NavButton>
            <NavButton sectionId="learning">{t.nav.learning}</NavButton>
            <NavButton sectionId="references">{t.nav.references}</NavButton>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-8">
        {activeSection === 'overview' && (
          <section id="overview">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-2xl">
                    <div className="flex items-center mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4"><Star className="w-6 h-6 text-blue-600" /></div>
                        <h2 className="text-2xl font-bold text-gray-800">{t.overview.function}</h2>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                        <strong>{t.overview.function_desc}</strong><br />
                        {t.overview.function_comp}
                    </p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-2xl">
                    <div className="flex items-center mb-6">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4"><CheckCircle className="w-6 h-6 text-green-600" /></div>
                        <h2 className="text-2xl font-bold text-gray-800">{t.overview.topic_focus}</h2>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                        {t.overview.topic_focus_desc}<br />
                        <strong>{t.overview.topic_focus_engine}</strong>
                    </p>
                </div>
            </div>
          </section>
        )}
        
        {activeSection === 'topics' && (
            <section id="topics">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-8">{t.topics.title}</h2>
                    <div className="space-y-4">
                        <div className="border-l-4 border-blue-500 pl-6 py-4">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">{t.topics.unit}</h3>
                            <div className="space-y-3">
                                {/* Heat-engine cycle */}
                                <TopicItem topicId="heat_cycle" title={t.topics.items.heat_cycle.title} isExpanded={expandedTopics.has('heat_cycle')} onToggle={() => toggleTopic('heat_cycle')}>
                                    <div className="bg-blue-50 p-4 rounded-lg mb-4">
                                        <h4 className="font-semibold text-blue-800 mb-2">{t.topics.items.heat_cycle.def_title}</h4>
                                        <p className="text-gray-700 text-sm mb-3">{t.topics.items.heat_cycle.def_desc}</p>
                                        <div className="grid md:grid-cols-2 gap-4 mt-4">
                                            <div className="bg-white p-3 rounded border"><h5 className="font-medium text-gray-800 mb-2">{t.topics.items.heat_cycle.otto_title}</h5><ul className="text-xs text-gray-600 space-y-1">{t.topics.items.heat_cycle.otto_points.map(p=><li key={p}>{p}</li>)}</ul></div>
                                            <div className="bg-white p-3 rounded border"><h5 className="font-medium text-gray-800 mb-2">{t.topics.items.heat_cycle.diesel_title}</h5><ul className="text-xs text-gray-600 space-y-1">{t.topics.items.heat_cycle.diesel_points.map(p=><li key={p}>{p}</li>)}</ul></div>
                                        </div>
                                        <div className="mt-4 p-3 bg-yellow-50 rounded border-l-4 border-yellow-400"><p className="text-sm text-yellow-800"><strong>{lang === 'id' ? 'Penting' : 'Important'}:</strong> {t.topics.items.heat_cycle.important.split(': ')[1]}</p></div>
                                        
                                        <hr className="my-6 border-gray-300" />

                                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                                            <h4 className="font-semibold text-blue-800 mb-4">{t.topics.items.heat_cycle.details.title}</h4>
                                            <div className="space-y-4 mb-6">
                                                {t.topics.items.heat_cycle.details.concepts.map((concept, index) => (
                                                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                                                        <h5 className="font-semibold text-gray-800">{concept.title}</h5>
                                                        <p className="text-sm text-gray-600 mt-1">{concept.desc}</p>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="bg-gray-100 p-4 rounded-lg">
                                                <h4 className="font-semibold text-gray-800 mb-2">{t.topics.items.heat_cycle.details.formula_title}</h4>
                                                <p className="text-sm text-gray-600 mb-4">{t.topics.items.heat_cycle.details.formula_intro}</p>
                                                <div className="space-y-3">
                                                    <div className="p-3 bg-blue-100 rounded-lg">
                                                        <p className="font-mono text-blue-800 text-center text-lg">{t.topics.items.heat_cycle.details.work_formula}</p>
                                                        <p className="text-sm text-blue-700 text-center mt-1">{t.topics.items.heat_cycle.details.work_formula_desc}</p>
                                                    </div>
                                                    <div className="p-3 bg-green-100 rounded-lg">
                                                        <p className="font-mono text-green-800 text-center text-lg">{t.topics.items.heat_cycle.details.efficiency_formula}</p>
                                                        <p className="text-sm text-green-700 text-center mt-1">{t.topics.items.heat_cycle.details.efficiency_formula_desc}</p>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-600 mt-4 italic">{t.topics.items.heat_cycle.details.application_note}</p>
                                            </div>
                                        </div>
                                    </div>
                                </TopicItem>
                                {/* Ideal gas cycle */}
                                <TopicItem topicId="gas_cycle" title={t.topics.items.gas_cycle.title} isExpanded={expandedTopics.has('gas_cycle')} onToggle={() => toggleTopic('gas_cycle')}>
                                    <div className="bg-green-50 p-4 rounded-lg mb-4">
                                        <h4 className="font-semibold text-green-800 mb-2">{t.topics.items.gas_cycle.def_title}</h4>
                                        <p className="text-gray-700 text-sm mb-4">{t.topics.items.gas_cycle.def_desc}</p>
                                        
                                        <div className="bg-white p-4 rounded-lg border border-gray-200 mb-4">
                                            <p className="text-sm text-gray-600 mb-3">{t.topics.items.gas_cycle.cycles_intro}</p>
                                            <div className="grid md:grid-cols-2 gap-3">
                                                {t.topics.items.gas_cycle.cycle_types.map((cycle, i) => (
                                                    <div key={i} className="bg-gray-50 p-3 rounded-lg">
                                                        <h5 className="font-semibold text-gray-800">{cycle.name}</h5>
                                                        <p className="text-xs text-gray-600 mt-1">{cycle.pv_diagram_desc}</p>
                                                        <p className="text-xs text-blue-700 mt-1"><strong>{cycle.engine_type.split(':')[0]}:</strong>{cycle.engine_type.split(':')[1]}</p>
                                                        <p className="text-xs text-red-700 mt-1"><strong>{cycle.max_vals.split(':')[0]}:</strong>{cycle.max_vals.split(':')[1]}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <hr className="my-6 border-gray-300" />
                                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                                            <h5 className="font-semibold text-green-800 mb-3">{t.topics.items.gas_cycle.diesel_focus_title}</h5>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div>
                                                    <h6 className="font-medium text-gray-800 mb-2">{t.topics.items.gas_cycle.pv_diagram_title}</h6>
                                                    <div className="space-y-2">
                                                        {t.topics.items.gas_cycle.pv_steps.map((step, i) => (
                                                            <div key={i} className="text-xs p-2 rounded bg-gray-50">
                                                                <strong>{step.title}:</strong> {step.desc}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div>
                                                    <h6 className="font-medium text-gray-800 mb-2">{t.topics.items.gas_cycle.efficiency_title}</h6>
                                                    <div className="bg-gray-100 p-3 rounded font-mono text-center text-sm mb-2 break-all">{t.topics.items.gas_cycle.efficiency_formula}</div>
                                                    <ul className="text-xs text-gray-600 space-y-1">
                                                        {t.topics.items.gas_cycle.efficiency_vars.map(v => <li key={v}>{v}</li>)}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <hr className="my-6 border-gray-300" />

                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="bg-white p-4 rounded-lg border border-gray-200">
                                                <h5 className="font-semibold text-green-800 mb-2">{t.topics.items.gas_cycle.acting_title}</h5>
                                                <p className="text-sm text-gray-600 mb-3">{t.topics.items.gas_cycle.acting_desc}</p>
                                                <div className="space-y-2 text-xs">
                                                    <p dangerouslySetInnerHTML={{ __html: t.topics.items.gas_cycle.single_acting }} />
                                                    <p dangerouslySetInnerHTML={{ __html: t.topics.items.gas_cycle.double_acting }} />
                                                </div>
                                            </div>
                                            <div className="bg-white p-4 rounded-lg border border-gray-200">
                                                <h5 className="font-semibold text-green-800 mb-2">{t.topics.items.gas_cycle.timing_diagram_title}</h5>
                                                <p className="text-sm text-gray-600 mb-3">{t.topics.items.gas_cycle.timing_diagram_intro}</p>
                                                <ul className="space-y-1 text-xs">
                                                    {t.topics.items.gas_cycle.timing_events.map(e => <li key={e.event}><strong>{e.event}:</strong> {e.angle}</li>)}
                                                </ul>
                                                <p className="text-xs text-gray-600 mt-2 italic">{t.topics.items.gas_cycle.timing_note}</p>
                                            </div>
                                        </div>
                                    </div>
                                </TopicItem>
                                {/* All other topics... */}
                                <TopicItem topicId="combustion" title={t.topics.items.combustion.title} isExpanded={expandedTopics.has('combustion')} onToggle={() => toggleTopic('combustion')}>
                                    <div className="bg-orange-50 p-4 rounded-lg mb-4">
                                        <h4 className="font-semibold text-orange-800 mb-2">{t.topics.items.combustion.def_title}</h4>
                                        <p className="text-gray-700 text-sm mb-3">{t.topics.items.combustion.def_desc}</p>
                                        <div className="space-y-4">
                                            <div className="bg-white p-3 rounded border">
                                                <h5 className="font-medium text-gray-800 mb-2">{t.topics.items.combustion.atomization_process}</h5>
                                                <div className="grid md:grid-cols-3 gap-2 text-xs">
                                                    {t.topics.items.combustion.atomization_steps.map((step, i) => (
                                                        <div key={i} className={cn("p-2 rounded text-center", ["bg-blue-50", "bg-green-50", "bg-red-50"][i])}>
                                                            <div className={cn("font-semibold", ["text-blue-800", "text-green-800", "text-red-800"][i])}>{step.title}</div>
                                                            <div className={cn(["text-blue-600", "text-green-600", "text-red-600"][i])} dangerouslySetInnerHTML={{ __html: step.desc }} />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="bg-white p-3 rounded border">
                                                <h5 className="font-medium text-gray-800 mb-2">{t.topics.items.combustion.combustion_stages}</h5>
                                                <div className="space-y-2">
                                                    {t.topics.items.combustion.stages.map((stage, i) => (
                                                        <div key={i} className="flex items-center space-x-3">
                                                            <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold", ["bg-yellow-400", "bg-orange-400", "bg-red-400", "bg-gray-400"][i])}>{stage.id}</div>
                                                            <div className="text-sm"><strong>{stage.title}</strong> {stage.desc}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="bg-white p-3 rounded border">
                                                <h5 className="font-medium text-gray-800 mb-2">{t.topics.items.combustion.factors_title}</h5>
                                                <div className="grid md:grid-cols-2 gap-2 text-xs">
                                                    <ul className="space-y-1">{t.topics.items.combustion.factors_list1.map(f=><li key={f}>{f}</li>)}</ul>
                                                    <ul className="space-y-1">{t.topics.items.combustion.factors_list2.map(f=><li key={f}>{f}</li>)}</ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-4 p-3 bg-orange-100 rounded border-l-4 border-orange-400"><p className="text-sm text-orange-800">{t.topics.items.combustion.application}</p></div>
                                        
                                        <hr className="my-6 border-gray-300" />

                                        <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
                                            <div>
                                                <h4 className="font-semibold text-orange-800 mb-2">{t.topics.items.combustion.details.process_title}</h4>
                                                <p className="text-sm text-gray-700">{t.topics.items.combustion.details.process_desc}</p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-orange-800 mb-2">{t.topics.items.combustion.details.cv_title}</h4>
                                                <p className="text-sm text-gray-700">{t.topics.items.combustion.details.cv_desc}</p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-orange-800 mb-2">{t.topics.items.combustion.details.composition_title}</h4>
                                                <div className="grid md:grid-cols-2 gap-4 text-sm">
                                                    <div className="bg-gray-50 p-3 rounded">
                                                        <h5 className="font-medium text-gray-800 mb-1">{t.topics.items.combustion.details.combustibles_title}</h5>
                                                        <ul className="list-disc list-inside text-xs">{t.topics.items.combustion.details.combustibles.map(c => <li key={c}>{c}</li>)}</ul>
                                                    </div>
                                                    <div className="bg-gray-50 p-3 rounded">
                                                        <h5 className="font-medium text-gray-800 mb-1">{t.topics.items.combustion.details.undesirables_title}</h5>
                                                        <ul className="list-disc list-inside text-xs space-y-1">{t.topics.items.combustion.details.undesirables.map(u => <li key={u} dangerouslySetInnerHTML={{ __html: u }} />)}</ul>
                                                    </div>
                                                </div>
                                                <div className="bg-gray-50 p-3 rounded mt-3">
                                                    <h5 className="font-medium text-gray-800 mb-1">{t.topics.items.combustion.details.fuel_properties_title}</h5>
                                                    <ul className="list-disc list-inside text-xs">{t.topics.items.combustion.details.fuel_properties.map(p => <li key={p}>{p}</li>)}</ul>
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-orange-800 mb-2">{t.topics.items.combustion.details.injector_title}</h4>
                                                <div className="bg-gray-50 p-3 rounded">
                                                    <h5 className="font-medium text-gray-800 mb-1">{t.topics.items.combustion.details.atomization_swirl_title}</h5>
                                                    <p className="text-xs text-gray-600" dangerouslySetInnerHTML={{ __html: t.topics.items.combustion.details.atomization_swirl_desc }} />
                                                </div>
                                                <div className="bg-gray-50 p-3 rounded mt-2">
                                                    <h5 className="font-medium text-gray-800 mb-1">{t.topics.items.combustion.details.injector_care_title}</h5>
                                                    <p className="text-xs text-gray-600">{t.topics.items.combustion.details.injector_care_desc}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </TopicItem>
                                <TopicItem topicId="engine_types" title={t.topics.items.engine_types.title} isExpanded={expandedTopics.has('engine_types')} onToggle={() => toggleTopic('engine_types')}>
                                    <div className="bg-purple-50 p-4 rounded-lg mb-4">
                                        <h4 className="font-semibold text-purple-800 mb-2">{t.topics.items.engine_types.def_title}</h4>
                                        <p className="text-gray-700 text-sm mb-3">{t.topics.items.engine_types.def_desc}</p>
                                        <div className="space-y-4">
                                            <div className="bg-white p-3 rounded border">
                                                <h5 className="font-medium text-gray-800 mb-2">{t.topics.items.engine_types.by_speed}</h5>
                                                <div className="grid md:grid-cols-3 gap-3">
                                                    {t.topics.items.engine_types.speeds.map((s, i) => (
                                                        <div key={i} className={cn("p-3 rounded border-l-4", ["border-red-400 bg-red-50", "border-yellow-400 bg-yellow-50", "border-green-400 bg-green-50"][i])}>
                                                            <h6 className={cn("font-semibold text-sm", ["text-red-800", "text-yellow-800", "text-green-800"][i])}>{s.title}</h6>
                                                            <div className={cn("text-xs mt-1", ["text-red-700", "text-yellow-700", "text-green-700"][i])}>
                                                                <div>{s.rpm}</div><div>{s.use}</div><div>{s.type}</div><div>{s.bore}</div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="bg-white p-3 rounded border">
                                                <h5 className="font-medium text-gray-800 mb-2">{t.topics.items.engine_types.by_app}</h5>
                                                <div className="grid md:grid-cols-2 gap-3">
                                                    <div className="space-y-2">
                                                        <div className="bg-blue-50 p-2 rounded"><h6 className="font-semibold text-blue-800 text-sm">{t.topics.items.engine_types.apps.main.title}</h6><ul className="text-xs text-blue-700 mt-1 space-y-1">{t.topics.items.engine_types.apps.main.points.map(p=><li key={p}>{p}</li>)}</ul></div>
                                                        <div className="bg-orange-50 p-2 rounded"><h6 className="font-semibold text-orange-800 text-sm">{t.topics.items.engine_types.apps.aux.title}</h6><ul className="text-xs text-orange-700 mt-1 space-y-1">{t.topics.items.engine_types.apps.aux.points.map(p=><li key={p}>{p}</li>)}</ul></div>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="bg-indigo-50 p-2 rounded"><h6 className="font-semibold text-indigo-800 text-sm">{t.topics.items.engine_types.apps.dual.title}</h6><ul className="text-xs text-indigo-700 mt-1 space-y-1">{t.topics.items.engine_types.apps.dual.points.map(p=><li key={p}>{p}</li>)}</ul></div>
                                                        <div className="bg-teal-50 p-2 rounded"><h6 className="font-semibold text-teal-800 text-sm">{t.topics.items.engine_types.apps.hybrid.title}</h6><ul className="text-xs text-teal-700 mt-1 space-y-1">{t.topics.items.engine_types.apps.hybrid.points.map(p=><li key={p}>{p}</li>)}</ul></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="bg-white p-3 rounded border">
                                                <h5 className="font-medium text-gray-800 mb-2">{t.topics.items.engine_types.manufacturers}</h5>
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                                                    {t.topics.items.engine_types.brands.map(b => (
                                                        <div key={b.name} className="bg-gray-100 p-2 rounded text-center"><div className="font-semibold">{b.name}</div><div className="text-gray-600">{b.type}</div></div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-4 p-3 bg-purple-100 rounded border-l-4 border-purple-400"><p className="text-sm text-purple-800">{t.topics.items.engine_types.trend}</p></div>
                                        
                                        <hr className="my-6 border-gray-300" />

                                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                                            <h4 className="font-semibold text-purple-800 mb-3">{t.topics.items.engine_types.details.title}</h4>
                                            <p className="text-sm text-gray-600 mb-4">{t.topics.items.engine_types.details.intro}</p>
                                            <div className="space-y-4">
                                                {t.topics.items.engine_types.details.points.map((point, index) => (
                                                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                                                        <h5 className="font-semibold text-gray-800">{point.title}</h5>
                                                        <p className="text-sm text-gray-600 mt-1" dangerouslySetInnerHTML={{ __html: point.desc }} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </TopicItem>
                                <TopicItem topicId="principles" title={t.topics.items.principles.title} isExpanded={expandedTopics.has('principles')} onToggle={() => toggleTopic('principles')}>
                                    <div className="bg-indigo-50 p-4 rounded-lg mb-4">
                                        <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.def_title}</h4>
                                        <p className="text-gray-700 text-sm mb-3">{t.topics.items.principles.def_desc}</p>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="bg-white p-3 rounded border">
                                                <h5 className="font-medium text-gray-800 mb-2">{t.topics.items.principles.four_stroke_title}</h5>
                                                <div className="space-y-2 text-xs text-gray-600">{t.topics.items.principles.four_stroke_steps.map(s=><div key={s.title}><strong className="text-gray-800">{s.title}:</strong> <span dangerouslySetInnerHTML={{ __html: s.desc }} /></div>)}</div>
                                                <div className="mt-3 p-2 bg-yellow-100 rounded text-xs text-yellow-800">{t.topics.items.principles.four_stroke_note}</div>
                                            </div>
                                            <div className="bg-white p-3 rounded border">
                                                <h5 className="font-medium text-gray-800 mb-2">{t.topics.items.principles.two_stroke_title}</h5>
                                                <div className="space-y-2 text-xs text-gray-600">{t.topics.items.principles.two_stroke_steps.map(s=><div key={s.title}><strong className="text-gray-800">{s.title}:</strong> <span dangerouslySetInnerHTML={{ __html: s.desc }} /></div>)}</div>
                                                <div className="mt-3 p-2 bg-yellow-100 rounded text-xs text-yellow-800">{t.topics.items.principles.two_stroke_note}</div>
                                            </div>
                                        </div>
                                        
                                        <hr className="my-6 border-gray-300" />

                                        <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
                                            <div>
                                                <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.details.indicator_title}</h4>
                                                <p className="text-sm text-gray-700 mb-2">{t.topics.items.principles.details.indicator_desc}</p>
                                                <p className="text-sm text-gray-700">{t.topics.items.principles.details.indicator_problems}</p>
                                                <p className="text-sm text-gray-700 mt-2">{t.topics.items.principles.details.peak_pressure}</p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.details.power_calc_title}</h4>
                                                <p className="text-sm text-gray-700 mb-2">{t.topics.items.principles.details.power_formula_intro}</p>
                                                <div className="bg-gray-100 p-3 rounded font-mono text-sm mb-2 break-all">{t.topics.items.principles.details.power_formula}</div>
                                                <ul className="list-disc list-inside text-xs text-gray-600 space-y-1">
                                                    {t.topics.items.principles.details.power_vars.map(v => <li key={v}>{v}</li>)}
                                                </ul>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.details.compression_pressure_title}</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                                                    {t.topics.items.principles.details.compression_pressure_table.map((item, i) => (
                                                        <div key={i} className="bg-gray-50 p-2 rounded">
                                                            <strong>{item.type}:</strong><br/>
                                                            Kompresi: {item.compression}<br/>
                                                            Maks. Tekanan: {item.max_pressure}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.details.supercharging_title}</h4>
                                                <p className="text-sm text-gray-700 mb-2">{t.topics.items.principles.details.supercharging_reason}</p>
                                                <p className="text-sm text-gray-700 mb-2">{t.topics.items.principles.details.supercharge_pressures}</p>
                                                <p className="text-sm text-gray-700">{t.topics.items.principles.details.supercharging_system}</p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.details.pv_mrt_title}</h4>
                                                <p className="text-sm text-gray-700">{t.topics.items.principles.details.pv_mrt_desc}</p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.details.fuel_injection_title}</h4>
                                                <p className="text-sm text-gray-700 mb-2">{t.topics.items.principles.details.high_pressure_reason}</p>
                                                <p className="text-sm text-gray-700">{t.topics.items.principles.details.hydraulic_injector_features}</p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.details.energy_distribution_title}</h4>
                                                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                                    {t.topics.items.principles.details.energy_distribution_list.map(item => <li key={item}>{item}</li>)}
                                                </ul>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-indigo-800 mb-2">{t.topics.items.principles.details.performance_values_title}</h4>
                                                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                                    {t.topics.items.principles.details.performance_values_list.map(item => <li key={item}>{item}</li>)}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </TopicItem>
                                <TopicItem topicId="construction" title={t.topics.items.construction.title} isExpanded={expandedTopics.has('construction')} onToggle={() => toggleTopic('construction')}>
                                    <div className="bg-teal-50 p-4 rounded-lg mb-4">
                                        <h4 className="font-semibold text-teal-800 mb-2">{t.topics.items.construction.def_title}</h4>
                                        <p className="text-gray-700 text-sm mb-3">{t.topics.items.construction.def_desc}</p>
                                        <div className="space-y-4">
                                            <div className="bg-white p-3 rounded border"><h5 className="font-medium text-gray-800 mb-2">{t.topics.items.construction.stationary_title}</h5><ul className="text-xs text-gray-600 space-y-1">{t.topics.items.construction.stationary_parts.map(p=><li key={p}>{p}</li>)}</ul></div>
                                            <div className="bg-white p-3 rounded border"><h5 className="font-medium text-gray-800 mb-2">{t.topics.items.construction.moving_title}</h5><ul className="text-xs text-gray-600 space-y-1">{t.topics.items.construction.moving_parts.map(p=><li key={p}>{p}</li>)}</ul></div>
                                        </div>
                                    </div>
                                </TopicItem>
                                <div className="ml-6 space-y-3 mt-4">
                                    <TopicItem topicId="large_bore" title={t.topics.items.large_bore.title} isExpanded={expandedTopics.has('large_bore')} onToggle={() => toggleTopic('large_bore')} className="bg-blue-50">
                                        <div className="bg-sky-50 p-4 rounded-lg mb-4">
                                            <h4 className="font-semibold text-sky-800 mb-2">{t.topics.items.large_bore.def_title}</h4>
                                            <p className="text-gray-700 text-sm mb-3">{t.topics.items.large_bore.def_desc}</p>
                                            <div className="space-y-4">
                                                <div className="bg-white p-3 rounded border"><h5 className="font-medium text-gray-800 mb-2">{t.topics.items.large_bore.features_title}</h5><ul className="text-xs text-gray-600 space-y-1">{t.topics.items.large_bore.features.map(f=><li key={f}>{f}</li>)}</ul></div>
                                                <div className="mt-4 p-3 bg-blue-100 rounded border-l-4 border-blue-400"><p className="text-sm text-blue-800">{t.topics.items.large_bore.advantage}</p></div>
                                            </div>
                                        </div>
                                    </TopicItem>
                                    <TopicItem topicId="medium_speed" title={t.topics.items.medium_speed.title} isExpanded={expandedTopics.has('medium_speed')} onToggle={() => toggleTopic('medium_speed')} className="bg-blue-50">
                                        <div className="bg-amber-50 p-4 rounded-lg mb-4">
                                            <h4 className="font-semibold text-amber-800 mb-2">{t.topics.items.medium_speed.def_title}</h4>
                                            <p className="text-gray-700 text-sm mb-3">{t.topics.items.medium_speed.def_desc}</p>
                                            <div className="space-y-4">
                                                <div className="bg-white p-3 rounded border"><h5 className="font-medium text-gray-800 mb-2">{t.topics.items.medium_speed.features_title}</h5><ul className="text-xs text-gray-600 space-y-1">{t.topics.items.medium_speed.features.map(f=><li key={f}>{f}</li>)}</ul></div>
                                                <div className="mt-4 p-3 bg-orange-100 rounded border-l-4 border-orange-400"><p className="text-sm text-orange-800">{t.topics.items.medium_speed.advantage}</p></div>
                                            </div>
                                        </div>
                                    </TopicItem>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        )}

        {activeSection === 'learning' && (
            <section id="learning">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-8">{t.learning.title}</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {t.learning.objectives.map((obj, i) => (
                            <div key={i} className={cn("p-6 rounded-lg border-l-4", ["from-blue-50 to-blue-100 border-blue-500", "from-green-50 to-green-100 border-green-500", "from-purple-50 to-purple-100 border-purple-500", "from-orange-50 to-orange-100 border-orange-500"][i])} style={{background: `linear-gradient(to right, var(--tw-gradient-stops))`}}>
                                <div className="flex items-start space-x-4">
                                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1", ["bg-blue-500", "bg-green-500", "bg-purple-500", "bg-orange-500"][i])}>
                                        <span className="text-white font-bold text-sm">{i + 1}</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-800 mb-2">{obj.title}</h3>
                                        <p className="text-gray-600 text-sm mb-2">{lang === 'id' ? obj.desc : obj.en_desc}</p>
                                        <p className="text-gray-500 text-xs italic">{lang === 'id' ? obj.en_desc : obj.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        )}

        {activeSection === 'references' && (
            <section id="references">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-8">{t.references.title}</h2>
                    <div className="space-y-4 text-gray-700">
                        <p>{t.references.intro}</p>
                        <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
                            {t.references.list.map(ref => <li key={ref}>{ref}</li>)}
                        </ul>
                    </div>
                </div>
            </section>
        )}
      </main>

      <footer className="bg-white shadow-inner mt-8">
        <div className="container mx-auto px-6 py-8 text-center text-gray-500 text-sm">
          {t.footer.copyright}
        </div>
      </footer>
    </div>
  );
};

export default MarineEngineeringPage;