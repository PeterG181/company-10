import Image from 'next/image';

export default function Home() {
  return (
    <>
      {/* === 1. HOME SECTION === */}
      <section 
        id="home"
        className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-gray-900 text-white p-8 pt-20"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            
            {/* Kolom Teks */}
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h1 className="text-4xl lg:text-5xl font-bold">
                Welcome to TechNova
              </h1>
              <p className="mt-4 text-lg text-gray-300">
                We build innovative technology solutions to boost your business.
              </p>
              <button className="mt-8 rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-800">
                Get Started
              </button>
            </div>

            {/* Kolom Gambar */}
            <div className="w-full md:w-1/2 mt-8 md:mt-0">
              <Image
                src="/gambar-teknologi.png" // PASTIKAN NAMA GAMBAR, WIDTH, & HEIGHT SUDAH BENAR
                alt="TechNova innovative solutions"
                width={500}
                height={500}
                className="rounded-lg w-full h-auto"
                priority 
              />
            </div>
          </div>
        </div>
      </section>

      {/* === 2. ABOUT SECTION === */}
      <section 
        id="about"
        className="flex min-h-screen items-center justify-center bg-gray-800 text-white p-8"
      >
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Misi Kami Adalah Mendorong Inovasi Anda
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Di TechNova, kami bukan sekadar penyedia layanan teknologi. Kami adalah arsitek dari transformasi digital Anda. Misi kami sederhana: memberdayakan setiap bisnis, dari startup hingga korporasi, untuk berkembang di era digital dengan solusi yang presisi.
          </p>
          <p className="mt-4 text-lg text-gray-300 leading-relaxed">
            Tim kami terdiri dari para engineer, designer, dan strategist yang bersemangat memecahkan masalah kompleks. Kami bekerja bukan hanya sebagai vendor, tapi sebagai mitra jangka panjang yang berdedikasi penuh pada kesuksesan Anda.
          </p>
        </div>
      </section>

      {/* === 3. SERVICES SECTION === */}
      <section 
        id="services"
        className="flex min-h-screen items-center justify-center bg-gray-900 text-white p-8"
      >
        <div className="container mx-auto max-w-6xl text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Solusi yang Kami Tawarkan</h2>
            <p className="text-lg text-gray-300 mb-12">Kami mengubah ide kompleks menjadi solusi digital yang efisien dan skalabel.</p>
            
            {/* Grid untuk Kartu Layanan */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
                {/* Kartu 1 */}
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-2">Web & Mobile Apps</h3>
                    <p className="text-gray-400">Kami membangun aplikasi custom yang cepat, aman, dan memberikan pengalaman pengguna (UX) terbaik untuk meningkatkan engagement pelanggan Anda.</p>
                </div>
                {/* Kartu 2 */}
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-2">Cloud & DevOps</h3>
                    <p className="text-gray-400">Maksimalkan efisiensi dan skalabilitas bisnis Anda. Kami membantu migrasi, manajemen, dan optimalisasi infrastruktur cloud Anda.</p>
                </div>
                {/* Kartu 3 */}
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-2">Data & AI Solutions</h3>
                    <p className="text-gray-400">Ubah data mentah Anda menjadi keputusan bisnis yang cerdas. Temukan wawasan tersembunyi dan otomatisasi proses dengan analitik & AI.</p>
                </div>
                {/* Kartu 4 */}
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-2">IT Strategy Consulting</h3>
                    <p className="text-gray-400">Kami siap memandu Anda merencanakan peta jalan (digital roadmap) yang paling efektif dan efisien sesuai kebutuhan unik bisnis Anda.</p>
                </div>
            </div>
        </div>
      </section>

      {/* === 4. CONTACT SECTION === */}
      <section 
        id="contact"
        className="flex min-h-screen items-center justify-center bg-gray-800 text-white p-8"
      >
        <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Mulai Proyek Anda Hari Ini</h2>
            <p className="text-lg text-gray-300 mb-8">
              Kami siap mendengar ide brilian Anda. Isi formulir di bawah, dan tim kami akan segera menghubungi Anda.
            </p>
            
            {/* Form Kontak */}
            <form className="max-w-xl mx-auto text-left">
              <div className="mb-4">
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-300">Nama Anda</label>
                <input type="text" id="name" className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="John Doe" required />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-300">Email Anda</label>
                <input type="email" id="email" className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="name@technova.com" required />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-300">Pesan Anda</label>
                <textarea id="message" rows={4} className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="Ceritakan tentang proyek Anda..."></textarea>
              </div>
              <button type="submit" className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
                Kirim Pesan
              </button>
            </form>
        </div>
      </section>
    </>
  );
}