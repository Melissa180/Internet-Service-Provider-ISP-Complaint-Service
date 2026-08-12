import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ISP Complaint System",
  description: "ISP Complaint System is a platform for submitting and managing complaints related to Internet Service Providers. Users can file complaints, track their status, and receive updates on resolutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        
         <nav
                className="flex items-left gap-2 bg-gray-800">
               <img src="logo.png" alt="Orange Logo" className="h-18 w-auto" /> 
            <div
           className="flex justify-end gap-6 p-4  text-white">
              <a href="/" className="hover:text-blue-300">
              
              <button className="orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
                Home
              </button>
              </a>
            <button className="orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
                
                < a href="file-complaint">
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
                File Complaint
              </button>
                </a>
              </button>
              
              <button 
              className="orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
                Track Status
              </button>
              <button className="orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
                Contact Support
              </button>
              
                 < a href="Report-History">
                 <button className="orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
                 Report History
              </button>
                 </a>
              </div>
            </nav>

      
        {children}
        
        <footer className="bg-gray-800 text-gray-300 text-center py-6">
          <p>© 2026 ISP Complaint System. All rights reserved.</p>
          
        </footer>
      </body>
    </html>
  );
}