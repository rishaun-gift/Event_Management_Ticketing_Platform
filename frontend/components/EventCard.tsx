
export default function EventCard({ event }: any) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition">
      <div className="h-40 bg-gray-300 rounded-t-lg"></div>
      <div className="p-4">
        <h3 className="font-semibold">{event.title}</h3>
        <p className="text-sm text-gray-500">{event.city} • {event.date}</p>
        <p className="mt-2 text-brand font-bold">₹{event.price}</p>
        <p className="mt-1 text-xs text-green-600">AI Pick: {event.reason}</p>
        <a href="/event" className="block mt-3 text-center bg-brand text-white py-2 rounded">
          Book Now
        </a>
      </div>
    </div>
  );
}
