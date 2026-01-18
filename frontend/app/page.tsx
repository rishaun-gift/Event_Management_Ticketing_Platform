
export default function Home() {
  return (
    <section>
      <div className="bg-brand text-white rounded-lg p-8 mb-8">
        <h1 className="text-4xl font-bold">Discover Events That Match You</h1>
        <p className="mt-2 text-sm">AI-powered discovery, pricing, and fraud-free ticketing</p>
        <a href="/explore" className="inline-block mt-4 bg-white text-brand px-6 py-2 rounded">
          Explore Events
        </a>
      </div>
    </section>
  );
}
