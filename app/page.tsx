export default function Home() {
  return (
    <div>
      {/* HOME */}
      <section
        id="home"
        className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white"
      >
        <h1 className="text-5xl font-bold mb-4">Welcome to TechNova</h1>
        <p className="text-lg text-gray-300 max-w-xl text-center">
          We build innovative technology solutions to boost your business.
        </p>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-800 px-6"
      >
        <h2 className="text-4xl font-bold mb-4">About Us</h2>
        <p className="max-w-2xl text-center text-lg">
          TechNova is a fictional technology company specializing in modern web
          development, cloud infrastructure, and digital transformation.
        </p>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-900 px-6"
      >
        <h2 className="text-4xl font-bold mb-6">Our Services</h2>
        <ul className="space-y-3 text-lg text-center">
          <li>🚀 Web Development</li>
          <li>☁️ Cloud Solutions</li>
          <li>🤖 AI Integration</li>
        </ul>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="min-h-screen flex flex-col items-center justify-center bg-gray-800 text-white px-6"
      >
        <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
        <p className="text-lg">Email: info@technova.com</p>
        <p className="text-lg">Phone: +62 812-3456-7890</p>
      </section>
    </div>
  );
}
