import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const glossaryData = {
    id: {
        "Atomisasi": "Proses memecah cairan (bahan bakar) menjadi tetesan-tetesan yang sangat kecil untuk memudahkan penguapan dan pencampuran dengan udara.",
        "Bedplate": "Fondasi atau dasar dari mesin, yang menopang komponen-komponen berat seperti crankshaft dan rangka mesin.",
        "Cetane Number": "Ukuran kualitas penyalaan bahan bakar diesel. Semakin tinggi angkanya, semakin cepat bahan bakar menyala setelah diinjeksikan.",
        "Connecting Rod (Batang Penghubung)": "Komponen yang menghubungkan piston ke crankshaft, mengubah gerakan naik-turun piston menjadi gerakan putar.",
        "Crankshaft (Poros Engkol)": "Poros utama mesin yang mengubah gerakan linear dari piston menjadi gerakan rotasi yang dapat digunakan untuk memutar baling-baling atau generator.",
        "Crosshead (Kepala Silang)": "Komponen pada mesin 2-tak besar yang menghubungkan batang piston (piston rod) dengan batang penghubung (connecting rod). Fungsinya adalah untuk menyerap gaya samping sehingga piston hanya bergerak lurus.",
        "Cylinder Head (Kepala Silinder)": "Penutup bagian atas blok silinder. Di sinilah katup-katup, injektor bahan bakar, dan busi (pada mesin bensin) berada.",
        "Governor": "Perangkat yang secara otomatis mengontrol kecepatan mesin dengan mengatur pasokan bahan bakar agar tetap konstan meskipun beban berubah.",
        "Ignition Delay (Keterlambatan Penyalaan)": "Waktu singkat antara saat bahan bakar diinjeksikan ke dalam silinder dan saat ia mulai terbakar.",
        "Mesin 2-Tak (Two-Stroke Engine)": "Mesin yang menyelesaikan satu siklus tenaga dalam dua langkah piston (satu putaran crankshaft).",
        "Mesin 4-Tak (Four-Stroke Engine)": "Mesin yang menyelesaikan satu siklus tenaga dalam empat langkah piston (dua putaran crankshaft).",
        "Piston (Torak)": "Komponen berbentuk silinder yang bergerak naik-turun di dalam liner silinder. Ia menerima tekanan dari gas hasil pembakaran.",
        "Rasio Kompresi": "Perbandingan antara volume total silinder (saat piston di titik terendah) dengan volume ruang bakar (saat piston di titik tertinggi).",
        "Scavenging (Pembilasan)": "Proses mendorong gas sisa pembakaran keluar dari silinder dan menggantinya dengan udara segar (atau campuran udara-bahan bakar) untuk siklus berikutnya.",
        "Siklus Diesel": "Siklus termodinamika ideal untuk mesin diesel, di mana pembakaran terjadi pada tekanan konstan.",
        "Siklus Mesin Kalor": "Serangkaian proses termodinamika yang berulang untuk mengubah energi panas menjadi kerja mekanik.",
        "Siklus Otto": "Siklus termodinamika ideal untuk mesin bensin, di mana pembakaran terjadi pada volume konstan.",
        "Supercharging / Turbocharging": "Proses memaksa lebih banyak udara masuk ke dalam silinder mesin daripada yang bisa dihisap secara alami. Tujuannya untuk meningkatkan tenaga mesin.",
        "Trunk Piston": "Jenis piston yang umum digunakan pada mesin 4-tak kecepatan menengah/tinggi. Piston ini terhubung langsung ke connecting rod melalui gudgeon pin dan juga berfungsi menyerap gaya samping.",
    },
    en: {
        "Atomization": "The process of breaking up a liquid (fuel) into very small droplets to facilitate evaporation and mixing with air.",
        "Bedplate": "The foundation or base of an engine, which supports heavy components like the crankshaft and engine frame.",
        "Cetane Number": "A measure of the ignition quality of diesel fuel. The higher the number, the faster the fuel ignites after being injected.",
        "Connecting Rod": "The component that connects the piston to the crankshaft, converting the reciprocating motion of the piston into rotational motion.",
        "Crankshaft": "The main shaft of an engine that converts the linear motion of the pistons into rotational motion, which can be used to turn a propeller or generator.",
        "Crosshead": "A component in large two-stroke engines that connects the piston rod to the connecting rod. Its function is to absorb side forces, ensuring the piston moves only in a straight line.",
        "Cylinder Head": "The cover for the top of the cylinder block. It houses the valves, fuel injector, and spark plug (in gasoline engines).",
        "Governor": "A device that automatically controls the engine's speed by regulating the fuel supply to keep it constant under varying loads.",
        "Ignition Delay": "The short period of time between the injection of fuel into the cylinder and the start of combustion.",
        "Two-Stroke Engine": "An engine that completes a power cycle in two strokes of the piston (one crankshaft revolution).",
        "Four-Stroke Engine": "An engine that completes a power cycle in four strokes of the piston (two crankshaft revolutions).",
        "Piston": "A cylindrical component that moves up and down within the cylinder liner. It receives the pressure from the combustion gases.",
        "Compression Ratio": "The ratio of the total volume of the cylinder (when the piston is at its lowest point) to the clearance volume (when the piston is at its highest point).",
        "Scavenging": "The process of pushing exhaust gases out of the cylinder and replacing them with a fresh charge of air (or air-fuel mixture) for the next cycle.",
        "Diesel Cycle": "The ideal thermodynamic cycle for diesel engines, where combustion occurs at constant pressure.",
        "Heat-Engine Cycle": "A series of repeated thermodynamic processes that convert heat energy into mechanical work.",
        "Otto Cycle": "The ideal thermodynamic cycle for gasoline engines, where combustion occurs at constant volume.",
        "Supercharging / Turbocharging": "The process of forcing more air into the engine's cylinders than it can draw in naturally. The goal is to increase engine power.",
        "Trunk Piston": "A type of piston common in medium/high-speed four-stroke engines. It connects directly to the connecting rod via a gudgeon pin and also absorbs side forces.",
    }
};

type Language = "id" | "en";

const GlossaryPage = () => {
    const [lang, setLang] = useState<Language>("id");
    const t = glossaryData[lang];
    const sortedTerms = Object.keys(t).sort((a, b) => a.localeCompare(b));

    const toggleLanguage = () => setLang(lang === "id" ? "en" : "id");

    return (
        <div className="bg-gray-50 min-h-screen p-4 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <Button asChild variant="outline" size="sm">
                        <Link to="/marine-engineering">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            {lang === 'id' ? 'Kembali ke Modul' : 'Back to Module'}
                        </Link>
                    </Button>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">
                        {lang === 'id' ? 'Glosarium Istilah' : 'Glossary of Terms'}
                    </h1>
                    <Button onClick={toggleLanguage} variant="secondary" size="sm">
                        {lang === 'id' ? 'EN' : 'ID'}
                    </Button>
                </div>

                <div className="space-y-4">
                    {sortedTerms.map(term => (
                        <Card key={term}>
                            <CardHeader>
                                <CardTitle className="text-lg text-blue-700">{term}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">{t[term as keyof typeof t]}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GlossaryPage;