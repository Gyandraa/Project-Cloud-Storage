import Link from "next/link";
import NavbarSection from "@/components/Navbar";
import {
  ShieldCheck,
  ArrowRight,
  GraduationCap,
  Folder,
  Zap,
  FolderArchive,
  Trash2,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900">
      <NavbarSection />

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Personal Cloud Storage</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-slate-900">
              Penyimpanan Cloud Pribadi untuk File Akademik &amp; Pribadi
            </h1>

            <p className="text-base text-slate-600 leading-relaxed">
              Jadikan setiap slide perkuliahan, tugas, dan dokumen pribadi tersimpan dalam satu ruang kerja yang tertata. Atur materi kuliah berdasarkan semester di{" "}
              <span className="font-semibold text-slate-900">Kuliah</span> dan simpan file sehari-hari di{" "}
              <span className="font-semibold text-slate-900">Umum</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                Create Account
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-semibold transition-colors"
              >
                Sign <span className="text-blue-500 ml-1 "> In</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-center font-semibold text-gray-600 font-sans text-md lg:text-lg">Memiliki 2 Kategori <span className="text-blue-500">Utama</span></h3>
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-base text-slate-900">Kuliah</h3>
              </div>
              <p className="text-sm text-slate-500 leading-5">
                Terstruktur berdasarkan Semester &amp; Mata Kuliah untuk silabus, catatan, dan laporan praktikum.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                  <Folder className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-base text-slate-900">Umum</h3>
              </div>
              <p className="text-sm text-slate-500 leading-5">
                Folder fleksibel untuk KTP, struk, foto, dokumen penting, dan proyek pribadi.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 ">
          <h3 className="mb-6 text-center lg:text-lg text-md font-semibold text-gray-600 font-sans">Keunggulan yang kami <span className="text-blue-500">miliki</span></h3>
          <section className="p-6 lg:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-3.5">
                <Zap className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Instant Search &amp; Filters
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Filter berdasarkan ruang, tipe file, atau tanggal unggah dalam hitungan detik.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <FolderArchive className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Bulk Actions &amp; ZIP
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Pilih banyak file sekaligus untuk dipindahkan, disalin, atau diunduh sebagai ZIP.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Trash2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    30-Day Safe Trash
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Pulihkan file tugas yang tidak sengaja terhapus kembali ke folder asalnya.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
