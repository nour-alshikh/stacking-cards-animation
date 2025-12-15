import StickyCards from "./components/StickyCards";

export default function Home() {
  return (
    <>
      <section className="min-h-screen flex items-center justify-center bg-slate-900">
        <h1 className="text-white text-xl lg:text-3xl font-bold text-center ">Scroll down</h1>
      </section>
      <StickyCards />
      <section className="min-h-screen flex items-center justify-center bg-slate-900">
        <h1 className="text-white text-xl lg:text-3xl font-bold text-center">End</h1>
      </section>
    </>
  );
}
