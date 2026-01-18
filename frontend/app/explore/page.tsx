
import EventCard from "../../components/EventCard";

const events = [
  { title: "Live Music Night", city: "Chennai", date: "Feb 10", price: 699, reason: "Music preference" },
  { title: "Tech Startup Meetup", city: "Bangalore", date: "Feb 15", price: 499, reason: "Tech interest" },
  { title: "Stand-up Comedy", city: "Chennai", date: "Feb 20", price: 599, reason: "Comedy events you attended" }
];

export default function Explore() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Recommended for You</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {events.map((e, i) => <EventCard key={i} event={e} />)}
      </div>
    </div>
  );
}
