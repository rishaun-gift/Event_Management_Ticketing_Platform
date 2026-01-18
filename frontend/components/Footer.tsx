export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        
        <div>
          <h3 className="text-white font-semibold mb-2">EventIQ</h3>
          <p>
            AI-driven event discovery, smart ticketing, and real-time organizer insights.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Explore</h4>
          <ul className="space-y-1">
            <li>Concerts</li>
            <li>Tech Events</li>
            <li>Comedy Shows</li>
            <li>Workshops</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">For Organizers</h4>
          <ul className="space-y-1">
            <li>Analytics Dashboard</li>
            <li>Dynamic Pricing</li>
            <li>Fraud Protection</li>
            <li>AI Insights</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-700 text-center py-4 text-xs">
        © 2026 EventIQ · Built for Neurobots Hackathon
      </div>
    </footer>
  );
}
