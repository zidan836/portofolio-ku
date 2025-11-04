import { MessageCircle, Instagram, Mail, Send } from 'lucide-react';

export default function Contact() {
  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '082322518554',
      link: 'https://wa.me/6282322518554',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      hoverColor: 'hover:bg-green-100',
    },
    {
      icon: Instagram,
      title: 'Instagram',
      value: '@zidan_tsu',
      link: 'https://instagram.com/zidan_tsu',
      color: 'from-pink-500 to-purple-500',
      bgColor: 'bg-pink-50',
      hoverColor: 'hover:bg-pink-100',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'zidanabdurrahman95@gmail.com',
      link: 'mailto:zidanabdurrahman95@gmail.com',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      hoverColor: 'hover:bg-blue-100',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzIxYTZmZiIgc3Ryb2tlLXdpZHRoPSIuNSIgb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm text-blue-300 px-4 py-2 rounded-full mb-4 font-semibold border border-blue-400/30">
              <Send className="w-4 h-4" />
              Get In Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Mari <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Terhubung!</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Saya terbuka untuk kolaborasi, proyek baru, atau sekadar mengobrol tentang teknologi dan bisnis
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className={`${method.bgColor} ${method.hoverColor} p-6 rounded-2xl transition-all transform hover:-translate-y-2 hover:shadow-2xl border border-white/10`}>
                  <div className={`w-14 h-14 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <method.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2 text-lg">{method.title}</h3>
                  <p className="text-sm text-gray-600 break-all">{method.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 md:p-10 border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-center">Kirim Pesan</h3>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Nama Lengkap</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Subjek</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all"
                  placeholder="Topik pesan Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Pesan</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all resize-none"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Send className="w-5 h-5" />
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="text-center mt-16 pt-8 border-t border-white/10 relative z-10">
        <p className="text-gray-400">
          © 2025 Zidan Abdurrahman. Dibuat dengan semangat dari Semarang.
        </p>
      </div>
    </section>
  );
}
