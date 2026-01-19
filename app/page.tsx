import { WaitlistForm } from "@/components/waitlist-form"
import { WorkshopSlideshow } from "@/components/workshop-slideshow"
import { Footer } from "@/components/footer"
import { MeshGradient } from "@paper-design/shaders-react"

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-900">
      <div className="fixed inset-0 z-0">
        <MeshGradient
          style={{ height: "100vh", width: "100vw" }}
          distortion={0.8}
          swirl={0.1}
          offsetX={0}
          offsetY={0}
          scale={1}
          rotation={0}
          speed={1}
          colors={["hsl(260, 90%, 27%)", "hsl(280, 68%, 36%)", "hsl(250, 91%, 64%)", "hsl(270, 61%, 57%)"]}
        />
      </div>

      <div className="relative z-10">
        {/* Main content */}
        <main className="flex items-center justify-center min-h-screen p-4 my-0">
          <div className="w-full max-w-2xl mx-auto text-center space-y-8">
            {/* Hero section */}
            <div className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-2xl font-sans">
              <h1 className="text-4xl md:text-6xl tracking-tight text-white drop-shadow-2xl py-[23px] font-semibold">
                2026 Amicitia Tax Workshop
              </h1>
              <h2 className="text-2xl md:text-4xl tracking-tight text-white drop-shadow-2xl font-semibold">
                Victoria Falls Edition
              </h2>
              <div className="max-w-lg drop-shadow-xl font-body h-auto text-center text-white leading-6 mx-auto px-0 py-4 font-normal text-lg tracking-[0.01em]">
                <p>Date : 28 January 2026</p>
                <p>Venue : Kumusha Lodge , Victoria Falls</p>
                <p>Time : 0900hrs to 1300hrs</p>
                <p className="pt-4">Investment Fee $90 including branded t shirt , notepad and pens and breakfast and lunch</p>
                <p className="font-bold pt-4"><span className="tag">Register Now</span> (Limited Seats - 20 seats left )</p>
              </div>
            </div>

            {/* Waitlist form */}
            <WaitlistForm />
          </div>
        </main>

        {/* Workshop Slideshow */}
        <section className="relative z-10">
          <WorkshopSlideshow />
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
