import { useEffect, useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Omar Aziz',
    platform: 'Google Reviews',
    rating: 5,
    time: '1 ay önce',
    text: 'Harika hizmet ve çok iyi saç kesimi. Kesinlikle tavsiye ederim.',
  },
  {
    name: 'Mohamed Ismail',
    platform: 'Google Reviews',
    rating: 5,
    time: '5 ay önce',
    text: 'Hizmet kalitesi gerçekten üst düzey! Salon çok temiz ve düzenli, detaylara verilen önem hemen fark ediliyor.',
  },
  {
    name: 'Abdalrazaq Baki',
    platform: 'Google Reviews',
    rating: 5,
    time: '2 ay önce',
    text: 'Gerçekten harika bir deneyimdi. Berber işinde çok profesyonel, saç kesimi ve sakal tıraşı tam istediğim gibi oldu. Atmosfer çok güzel ve çalışanlar çok güler yüzlü. İstanbul\'da iyi bir berber arıyorsanız kesinlikle tavsiye ederim.',
  },
]

export default function Reviews() {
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
    <section id="yorumlar" ref={sectionRef} className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="reveal opacity-0 inline-block text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">
            Müşteri Yorumları
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            Ne Dediler?
          </h2>
          <p className="reveal opacity-0 stagger-2 mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Müşterilerimizin deneyimlerinden
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className={`reveal opacity-0 stagger-${index + 1} group relative p-8 bg-card rounded-2xl border border-border hover:border-foreground/20 transition-all duration-500`}
            >
              {/* Quote icon */}
              <div className="absolute top-8 right-8 opacity-10">
                <Quote className="w-12 h-12 text-foreground" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-foreground text-foreground" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-foreground/90 leading-relaxed mb-8 relative z-10">
                {`"${review.text}"`}
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-border mb-6" />

              {/* Author info */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-foreground">{review.name}</h4>
                  <p className="text-sm text-muted-foreground">{review.platform}</p>
                </div>
                <span className="text-xs text-muted-foreground">{review.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="reveal opacity-0 stagger-4 mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-foreground text-foreground" />
              ))}
            </div>
            <span className="text-sm">5.0 Ortalama</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <span className="text-sm">Google Reviews</span>
          <div className="w-px h-4 bg-border" />
          <span className="text-sm">100+ Mutlu Müşteri</span>
        </div>
      </div>
    </section>
  )
}
