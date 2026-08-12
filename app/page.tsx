export default function Home() {
  return (
    <main className="hero-bg min-h-screen text-white flex flex-col items-center justify-center px-6">
          <style>
            {`
              .hero-bg {
                background-image: url('/bck.jpg');
                background-size: cover;
                background-position: center;
              }
            `}
          </style>

      <h1 className="text-5xl font-bold mb-4">Welcome</h1>
      <p className="text-lg text-gray-300 mb-8">
        A short tagline describing what you do goes here.
      </p>
    
    </main>
  );
}
export const metadata ={
   title: "ISP Complaint System",
    description: "A system for submitting and managing ISP complaints."
}