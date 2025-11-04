import { ShoppingCart, User, ExternalLink, Sparkles } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      icon: ShoppingCart,
      title: 'Situs Web Toko Digital Online',
      description: 'Situs web e-commerce yang dibuat menggunakan alat AI untuk penjualan produk digital. Platform modern dengan fitur lengkap untuk mengelola produk dan transaksi.',
      tags: ['E-commerce', 'AI-Powered', 'Digital Products'],
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
    },
    {
      icon: User,
      title: 'Layanan Situs Web Portofolio AI',
      description: 'Layanan yang saya tawarkan untuk membantu orang-orang membangun situs web portofolio profesional menggunakan AI. Cepat, modern, dan responsif.',
      tags: ['Portfolio', 'AI Design', 'Web Development'],
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 font-semibold">
              <Sparkles className="w-4 h-4" />
              Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Proyek <span className="text-blue-600">Saya</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Beberapa proyek yang telah saya kerjakan menggunakan teknologi modern dan AI
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group bg-gradient-to-br ${project.bgGradient} rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 overflow-hidden border border-white/50`}
              >
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                    <project.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-white/80 backdrop-blur-sm text-sm font-medium text-gray-700 rounded-full border border-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="inline-flex items-center gap-2 bg-slate-900 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all group-hover:shadow-lg">
                    Lihat Proyek
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Tertarik dengan Proyek Saya?
              </h3>
              <p className="text-gray-600 mb-6">
                Mari berkolaborasi dan ciptakan sesuatu yang luar biasa bersama!
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Hubungi Saya Sekarang
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
