"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      
      <div className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          
          <div className="space-y-6 text-gray-700">
            <p>
              <strong>Last Updated:</strong> November 2025
            </p>

            <p>
              GDEC Decorating Services ("we," "our," or "us") is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, and safeguard your information when you 
              visit our website or use our services.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Information We Collect</h2>
            <p>
              We may collect personal information that you provide to us, including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Name and contact information (email address, phone number, postal address)</li>
              <li>Project details and service requirements</li>
              <li>Communication preferences</li>
              <li>Any other information you choose to provide</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
            <p>
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide and improve our painting and decorating services</li>
              <li>Respond to your inquiries and communicate with you</li>
              <li>Send you quotes, estimates, and project updates</li>
              <li>Process transactions and manage our business relationship</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Information Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share 
              information with:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Service providers who assist in our business operations</li>
              <li>Legal authorities when required by law</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal 
              information against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Your Rights</h2>
            <p>
              Under UK data protection law, you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to processing of your data</li>
              <li>Request data portability</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Cookies</h2>
            <p>
              Our website may use cookies to enhance user experience. You can control cookie settings 
              through your browser preferences.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
            </p>
            <p className="mt-4">
              <strong>GDEC Decorating Services</strong><br />
              Norfolk, United Kingdom<br />
              Email: enquiries@gdecdecorating.com<br />
              Phone: +44 7853 651782
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by 
              posting the new Privacy Policy on this page and updating the "Last Updated" date.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}