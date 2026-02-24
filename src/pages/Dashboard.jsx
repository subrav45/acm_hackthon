import Header from "../components/Header";
import Footer from "../components/Footer";
import MapView from "../components/MapView";
import StatCards from "../components/StatCards";
import Charts from "../components/Charts";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">
          City Risk Overview
        </h1>

        <StatCards />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
          <div className="xl:col-span-2">
            <MapView />
          </div>
          <Charts />
        </div>
      </main>

      <Footer />
    </div>
  );
}