
export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
        <h1 className="text-2xl font-bold text-brand">EventIQ</h1>
        <div className="space-x-6 text-sm font-medium">
          <a href="/explore">Explore</a>
          <a href="/dashboard">Organizer</a>
        </div>
      </div>
    </nav>
  );
}
