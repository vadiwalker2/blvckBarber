import { useEffect, useRef } from 'react'
import { Scissors } from 'lucide-react'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    const element = document.querySelector('#iletisim')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="anasayfa"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('/hero-bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Background dark overlay for readability */}
      <div className="absolute inset-0 bg-background/60" />

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="mb-8 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-border">
            <Scissors className="w-7 h-7 text-foreground" />
          </div>
        </div>

        {/* Main Title */}
        <h1 className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <span className="block text-7xl md:text-9xl lg:text-[12rem] font-bold tracking-[0.2em] text-foreground leading-none">
            BLVCK
          </span>
          <span className="block text-4xl md:text-6xl lg:text-7xl font-light tracking-[0.4em] text-foreground/80 mt-4">
            BARBER
          </span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-in-up mt-10 text-lg md:text-xl text-muted-foreground font-light tracking-wider max-w-xl mx-auto" style={{ animationDelay: '200ms' }}>
          Erkek bakımında lüks deneyim.
          <br />
          İstanbul&apos;un kalbinde premium berber stüdyosu.
        </p>

        {/* Divider */}
        <div className="animate-fade-in-up my-12 flex items-center justify-center gap-4" style={{ animationDelay: '300ms' }}>
          <div className="w-12 h-px bg-border" />
          <div className="w-2 h-2 rounded-full bg-foreground/30" />
          <div className="w-12 h-px bg-border" />
        </div>

        {/* CTA */}
        <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <button
            onClick={scrollToContact}
            className="group inline-flex items-center gap-3 px-10 py-4 bg-foreground text-background text-sm font-semibold tracking-widest uppercase rounded-full hover:bg-foreground/90 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/10"
          >
            <span>Randevu Al</span>
            <svg 
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in-up absolute bottom-12 left-1/2 -translate-x-1/2" style={{ animationDelay: '500ms' }}>
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs tracking-widest uppercase">Keşfet</span>
            <div className="w-px h-12 bg-gradient-to-b from-border to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
