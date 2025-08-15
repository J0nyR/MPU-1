import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Footer } from "@/components/Footer";

const syllabusData = {
    id: {
        title: "Silabus Mata Pelajaran",
        back_to_module: "Kembali ke Modul",
        general_info: "Informasi Umum",
        subject: "Mata Pelajaran",
        subject_name: "Mesin Penggerak Utama 1",
        study_program: "Program Studi",
        study_program_name: "Teknika Kapal Niaga",
        time_allocation: "Alokasi Waktu",
        time_allocation_desc: "2 x 45 Menit / Minggu",
        odd_semester: "Semester Ganjil",
        odd_semester_desc: "18 Pertemuan (Termasuk tes formatif & sumatif)",
        even_semester: "Semester Genap",
        even_semester_desc: "18 Pertemuan (Termasuk tes formatif & sumatif)",
        course_outline: "Garis Besar Materi",
        topics: [
            "Siklus mesin kalor",
            "Siklus gas ideal",
            "Atomisasi & pembakaran bahan bakar diesel",
            "Jenis-jenis mesin",
            "Prinsip-prinsip mesin",
            "Konstruksi dasar",
            "Detail mesin (dua langkah) bore besar",
            "Mesin diesel (empat langkah) kecepatan sedang & tinggi"
        ]
    },
    en: {
        title: "Course Syllabus",
        back_to_module: "Back to Module",
        general_info: "General Information",
        subject: "Subject",
        subject_name: "Main Propulsion Engine 1",
        study_program: "Study Program",
        study_program_name: "Nautical Engineering",
        time_allocation: "Time Allocation",
        time_allocation_desc: "2 x 45 Minutes / Week",
        odd_semester: "Odd Semester",
        odd_semester_desc: "18 Meetings (Includes formative & summative tests)",
        even_semester: "Even Semester",
        even_semester_desc: "18 Meetings (Includes formative & summative tests)",
        course_outline: "Course Outline",
        topics: [
            "Heat-engine cycle",
            "Ideal gas cycle",
            "Diesel engine fuel atomization & combustion",
            "Engine types",
            "Engine principles",
            "Basic construction",
            "Details of large-bore (two-stroke) engines",
            "Medium & high-speed (four-stroke) diesel engines"
        ]
    }
};

type Language = "id" | "en";

const SyllabusPage = () => {
    const [lang, setLang] = useState<Language>("id");
    const t = syllabusData[lang];

    const toggleLanguage = () => setLang(lang === "id" ? "en" : "id");

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col p-4 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto w-full flex-grow">
                <div className="flex items-center justify-between mb-6">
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

                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle className="text-xl text-blue-800">{t.general_info}</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <p className="font-semibold text-gray-600">{t.subject}</p>
                            <p className="text-gray-800">{t.subject_name}</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <p className="font-semibold text-gray-600">{t.study_program}</p>
                            <p className="text-gray-800">{t.study_program_name}</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <p className="font-semibold text-gray-600">{t.time_allocation}</p>
                            <p className="text-gray-800">{t.time_allocation_desc}</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <p className="font-semibold text-gray-600">{t.odd_semester}</p>
                            <p className="text-gray-800">{t.odd_semester_desc}</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg sm:col-span-2">
                            <p className="font-semibold text-gray-600">{t.even_semester}</p>
                            <p className="text-gray-800">{t.even_semester_desc}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl text-blue-800">{t.course_outline}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {t.topics.map((topic, index) => (
                                <li key={index} className="flex items-start p-3 bg-blue-50 rounded-md">
                                    <BookOpen className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-700">{topic}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
            <Footer />
        </div>
    );
};

export default SyllabusPage;