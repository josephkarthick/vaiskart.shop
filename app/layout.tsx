import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Script from "next/script";
import { CartProvider } from "@/components/cart/CartContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/plugins.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>

      <body>
	   <CartProvider>
        <Header />

        <main>
          {children}
        </main>

        <Footer />
		
		<ToastContainer
			position="top-right"
			autoClose={2500}
			hideProgressBar={false}
			newestOnTop
			closeOnClick
			pauseOnHover
			draggable
			theme="light"
		/>		
		
      </CartProvider>
        {/* Supabase */}
        <Script
          src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"
          strategy="afterInteractive"
        />


        <Script
          src="/assets/js/plugins.js"
          strategy="afterInteractive"
        />

        <Script
          src="/assets/js/main.js"
          strategy="afterInteractive"
        />


{/* SEO */}
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "VaisKart",
      "url": "https://vaiskart.shop",
      "founder": {
        "@type": "Person",
        "name": "Joseph Karthick"
      },
      "foundingDate": "2025",
      "logo": "https://vaiskart.shop/logo.png",
      "description": "Manufacturer and supplier of premium garbage bags and household packaging products."
    }),
  }}
/>		

      </body>
	  
	  
    </html>
  );
}