export default function ContactSupport() {
  return (
    <main className="min-h-screen bg-gray-900 text-white px-6 py-16 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-4">Contact Support</h1>
      <p className="text-gray-300 mb-10 max-w-md text-center">
        Need help? Reach out to our support team using the details below, or send us a message.
      </p>

      <div className="w-full max-w-md flex flex-col gap-4 mb-12 text-center">
        <a href="mailto:melissayyeanay@gmail.com" className="text-orange-400 hover:underline">
          📧 melissayyeanay@gmail.com
        </a>
        <a href="tel:+231761225390" className="text-orange-400 hover:underline">
          📞 +231 761225390
        </a>
      </div>

      <div className="w-full max-w-md flex flex-col gap-6 text-gray-300 mb-12">
        <div>
          <h2 className="text-xl font-semibold text-white mb-1">Office Hours</h2>
          <p>Monday – Friday: 8:00 AM – 6:00 PM</p>
          
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white mb-1">Office Location</h2>
          <p>Byepass, Monrovia</p>
        </div>
      </div>

      <form className="w-full max-w-md flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="p-3 rounded bg-gray-800 text-white border border-gray-700" />
        <input type="email" placeholder="Your Email" className="p-3 rounded bg-gray-800 text-white border border-gray-700" />
        <textarea placeholder="Your Message" rows={5} className="p-3 rounded bg-gray-800 text-white border border-gray-700" />
        <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded">
          Send Message
        </button>
      </form>
      
    </main>
  );
}