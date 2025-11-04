import { GraduationCap, BookOpen, TrendingUp, Target } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Pendidikan',
      description: 'SMK Nusa Boarding School',
    },
    {
      icon: BookOpen,
      title: 'Jurusan',
      description: 'Bisnis & TI',
    },
    {
      icon: TrendingUp,
      title: 'Target',
      description: '1 Juta/Bulan',
    },
    {
      icon: Target,
      title: 'Fokus',
      description: 'Teknologi & Wirausaha',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Tentang <span className="text-blue-600">Saya</span>
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform">
                <div className="bg-white rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Zidan Abdurrahman</h3>

                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>
                      Hai, saya <span className="font-semibold text-blue-600">Zidan Abdurrahman</span>, siswa SMK Nusa Boarding School Semarang jurusan <span className="font-semibold">Bisnis</span>.
                    </p>

                    <p>
                      Di Nusa Boarding School, kami mempelajari TI dan nilai-nilai agama, melatih kami untuk menjadi Muslim yang tangguh dan disiplin.
                    </p>

                    <p>
                      Kami ditantang untuk menghasilkan <span className="font-semibold text-blue-600">1 juta rupiah per bulan</span> sebagai bagian dari target bisnis kami, yang memotivasi saya untuk terus meningkatkan keterampilan TI dan bisnis saya.
                    </p>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                    <p className="text-sm italic text-gray-700">
                      "Menggabungkan teknologi dengan nilai-nilai Islam untuk menciptakan dampak positif"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-6">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-blue-100"
                  >
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-600 to-cyan-500 p-6 rounded-xl text-white shadow-xl">
                <h4 className="font-bold text-xl mb-2">Lokasi</h4>
                <p className="text-blue-100">📍 Semarang, Jawa Tengah</p>
                <p className="text-blue-100">🏫 SMK Nusa Boarding School</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
