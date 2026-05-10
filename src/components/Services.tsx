import { useEffect, useRef } from 'react'
import { Scissors, Sparkles, Crown, Star } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Saç Kesimi',
    description: 'Modern ve klasik kesim teknikleri ile yüz hatlarınıza uygun mükemmel saç stili.',
    features: ['Yüz analizi', 'Stil danışmanlığı', 'Premium ürünler'],
  },
  {
    icon: Sparkles,
    title: 'Sakal Tasarımı',
    description: 'Profesyonel sakal şekillendirme ve bakım ile karakterinizi tamamlayan görünüm.',
    features: ['Keskin hatlar', 'Yumuşak geçişler', 'Bakım tavsiyeleri'],
  },
  {
    icon: Crown,
    title: 'Premium Tıraş',
    description: 'Sıcak havlu ve özel tıraş yağları ile geleneksel ustura tıraşı deneyimi.',
    features: ['Sıcak havlu', 'Özel yağlar', 'Yüz masajı'],
  },
  {
    icon: Star,
    title: 'Komple Bakım',
    description: 'Saç, sakal ve cilt bakımını kapsayan kapsamlı erkek bakım paketi.',
    features: ['Saç kesimi', 'Sakal düzeltme', 'Yüz bakımı'],
  },
]

export default function Services() {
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
    <section id="hizmetler" ref={sectionRef} className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="reveal opacity-0 inline-block text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">
            Hizmetlerimiz
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            Premium Bakım
          </h2>
          <p className="reveal opacity-0 stagger-2 mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Her detayın özenle tasarlandığı, lüks berber deneyimi için hizmetlerimiz
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`reveal opacity-0 stagger-${index + 1} group relative p-8 lg:p-10 bg-card rounded-2xl border border-border hover:border-foreground/20 transition-all duration-500 hover:shadow-2xl hover:shadow-white/5 hover:-translate-y-1`}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-secondary mb-6 group-hover:bg-foreground/10 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-semibold text-foreground mb-3 tracking-tight">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 text-xs tracking-wide text-muted-foreground bg-secondary rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Hover arrow */}
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg
                  className="w-5 h-5 text-foreground/50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 17L17 7M17 7H7M17 7v10"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
