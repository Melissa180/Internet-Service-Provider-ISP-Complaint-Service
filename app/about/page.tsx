export default function About() {
  return (
    <main
      className="min-h-screen text-white px-6 py-16 flex flex-col items-center relative"
      style={{
        backgroundImage: "url('/bck.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-2xl flex flex-col gap-6 text-gray-200">
        <h1 className="text-4xl font-bold text-white">About Us</h1>

        <p>
         ISP is a Internet Service Provider that function under Orange Liberia to provide reliable Internet services.
           We believe fast, dependable connectivity should accessible to everyone. Our goal is to make sure that our customer
           have  a seamless experience with our services that they can rely on. While our services arew accessible to everyone.
        </p>

        <div>
          <h2 className="text-2xl font-semibold text-white mb-2">Our Mission</h2>
          <p>
            To deliver reliable, affordable internet service while making it easy for
            customers to get support when something goes wrong.To deliver reliable, affordable internet service while making it easy for
            customers to get support when something goes wrong.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white mb-2">Coverage Area</h2>
          <p>
            We currently serve Monrovia and surrounding regions, with plans to expand
            coverage nationwide.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white mb-2">Why This Portal Exists</h2>
          <p>
            This complaint system was built so customers can report service issues
            quickly, track resolution progress, and reach support without long wait times.
          </p>
        </div>
      </div>
    </main>
  );
}