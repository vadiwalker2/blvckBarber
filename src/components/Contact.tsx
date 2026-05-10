import { useEffect, useRef } from 'react'
import { MapPin, Phone, Clock, Instagram, Twitter } from 'lucide-react'

export default function Contact() {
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

  return (
    <section id="iletisim" ref={sectionRef} className="py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="reveal opacity-0 inline-block text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">
            İletişim
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            Bize Ulaşın
          </h2>
          <p className="reveal opacity-0 stagger-2 mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Lüks berber deneyimi ve rezervasyon için bizimle iletişime geçin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone Card */}
          <div className="reveal opacity-0 stagger-1 bg-secondary/50 border border-border p-8 rounded-2xl flex flex-col items-center text-center hover:bg-secondary/80 transition-colors group">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-background mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <Phone className="w-8 h-8 text-foreground" />
            </div>
            <h4 className="text-xl font-bold text-foreground mb-3">Telefon</h4>
            <p className="text-muted-foreground mb-4">Rezervasyon ve bilgi için</p>
            <a href="tel:+902120000000" className="text-lg font-medium text-foreground hover:text-foreground/80 transition-colors mt-auto">
              +90 (212) 000 00 00
            </a>
          </div>

          {/* Social Media Card */}
          <div className="reveal opacity-0 stagger-2 bg-secondary/50 border border-border p-8 rounded-2xl flex flex-col items-center text-center hover:bg-secondary/80 transition-colors group">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-background mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <Instagram className="w-8 h-8 text-foreground" />
            </div>
            <h4 className="text-xl font-bold text-foreground mb-3">Sosyal Medya</h4>
            <p className="text-muted-foreground mb-6">Bizi takip edin</p>
            <div className="flex gap-4 mt-auto">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-background hover:bg-foreground hover:text-background transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-background hover:bg-foreground hover:text-background transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div className="reveal opacity-0 stagger-3 bg-secondary/50 border border-border p-8 rounded-2xl flex flex-col items-center text-center hover:bg-secondary/80 transition-colors group">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-background mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-8 h-8 text-foreground" />
            </div>
            <h4 className="text-xl font-bold text-foreground mb-3">Konum</h4>
            <p className="text-muted-foreground mb-4">Nişantaşı, Abdi İpekçi Cd.</p>
            <p className="text-foreground font-medium mt-auto">
              No: 42, Şişli / İstanbul
            </p>
          </div>

          {/* Hours Card */}
          <div className="reveal opacity-0 stagger-4 bg-secondary/50 border border-border p-8 rounded-2xl flex flex-col items-center text-center hover:bg-secondary/80 transition-colors group">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-background mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <Clock className="w-8 h-8 text-foreground" />
            </div>
            <h4 className="text-xl font-bold text-foreground mb-3">Saatler</h4>
            <p className="text-muted-foreground mb-4">Pazartesi - Cumartesi</p>
            <p className="text-foreground font-medium mt-auto">
              10:00 - 21:00
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
