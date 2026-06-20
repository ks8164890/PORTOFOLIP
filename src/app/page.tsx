import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import Work from "@/components/sections/Work";
import Connect from "@/components/sections/Connect";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="snap-y snap-proximity">
        <div className="snap-start">
          <Hero />
        </div>
        <div className="snap-start">
          <Journey />
        </div>
        <div className="snap-start">
          <Work />
        </div>
        <div className="snap-start">
          <Connect />
        </div>
      </main>
    </>
  );
}
