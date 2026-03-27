"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <>
      <Header />
      
      <div className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>
          
          <div className="space-y-6 text-gray-700">
            <p>
              <strong>Last Updated:</strong> November 2025
            </p>

            <p>
              These Terms of Service ("Terms") govern your use of the GDEC Decorating Services website 
              and services. By using our website or engaging our services, you agree to these Terms.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Services</h2>
            <p>
              GDEC Decorating Services provides professional painting, decorating, and kitchen spraying 
              services for residential and commercial properties in Norfolk and surrounding areas.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Quotes and Estimates</h2>
            <p>
              All quotes and estimates provided are valid for 30 days from the date of issue unless 
              otherwise stated. Quotes are based on the information provided at the time and may be 
              subject to change if project scope changes.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Payment Terms</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Payment terms will be agreed upon before work commences</li>
              <li>Deposits may be required for larger projects</li>
              <li>Final payment is due upon completion and satisfaction of work</li>
              <li>We accept payment by bank transfer, cash, or other agreed methods</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Project Timeline</h2>
            <p>
              We strive to complete all projects within the agreed timeframe. However, timelines may be 
              affected by factors beyond our control, including weather conditions, material availability, 
              or unforeseen site conditions.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Client Responsibilities</h2>
            <p>
              Clients are responsible for:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Providing clear access to work areas</li>
              <li>Removing or protecting personal items and furniture</li>
              <li>Ensuring utilities (water, electricity) are available</li>
              <li>Providing accurate information about the property and project requirements</li>
              <li>Obtaining necessary permissions for work on rental or leased properties</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Warranty</h2>
            <p>
              We stand behind the quality of our work. Any defects in workmanship will be addressed 
              within a reasonable timeframe. The warranty does not cover damage caused by:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Normal wear and tear</li>
              <li>Improper maintenance</li>
              <li>Structural issues or pre-existing conditions</li>
              <li>Acts of nature or accidents</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Cancellation Policy</h2>
            <p>
              If you need to cancel or reschedule a project, please notify us as soon as possible. 
              Cancellations made less than 48 hours before the scheduled start date may result in a 
              cancellation fee to cover materials already purchased and time reserved.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Liability</h2>
            <p>
              GDEC Decorating Services carries appropriate public liability insurance. We take care to 
              protect your property but are not liable for pre-existing damage, hidden defects, or 
              damage caused by factors outside our control.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Intellectual Property</h2>
            <p>
              All content on this website, including text, images, and logos, is the property of GDEC 
              Decorating Services and is protected by copyright law.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Changes to Services</h2>
            <p>
              We reserve the right to modify or discontinue services at any time. Changes to ongoing 
              projects will be communicated and agreed upon with clients.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Dispute Resolution</h2>
            <p>
              In the event of a dispute, we encourage direct communication to resolve issues amicably. 
              If resolution cannot be reached, disputes will be handled in accordance with UK law.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us:
            </p>
            <p className="mt-4">
              <strong>GDEC Decorating Services</strong><br />
              Norfolk, United Kingdom<br />
              Email: enquiries@gdecdecorating.com<br />
              Phone: +44 7853 651782
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Changes to Terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of our services after changes 
              constitutes acceptance of the new Terms. The "Last Updated" date at the top of this page 
              indicates when these Terms were last revised.
            </p>

            <p className="mt-8">
              By using our services, you acknowledge that you have read, understood, and agree to be 
              bound by these Terms of Service.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}