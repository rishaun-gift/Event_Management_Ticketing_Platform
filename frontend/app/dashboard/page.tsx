
export default function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Organizer Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">Tickets Sold: 156</div>
        <div className="bg-white p-4 rounded shadow">Revenue: ₹1,02,000</div>
        <div className="bg-white p-4 rounded shadow">Demand: High</div>
      </div>
      <p className="mt-6 text-green-700">
        AI Recommendation: Increase ticket price by 10% due to rising demand.
      </p>
    </div>
  );
}
