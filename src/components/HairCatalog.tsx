import { useEffect, useRef, useState } from 'react'
import { X, ChevronRight } from 'lucide-react'

const hairstyles = [
  {
    id: 1,
    name: 'Klasik Fade',
    description: 'Yanlarda kademeli geçiş ile temiz ve şık bir görünüm. Her yüz tipine uygun zamansız bir stil.',
    category: 'Klasik',
  },
  {
    id: 2,
    name: 'Tekstürlü Crop',
    description: 'Üstte tekstürlü ve hacimli, yanlarda kısa. Dinamik ve modern bir tercih.',
    category: 'Modern',
  },
  {
    id: 3,
    name: 'Slick Back',
    description: 'Arkaya taranmış, parlak ve sofistike. İş dünyası profesyonelleri için ideal.',
    category: 'Klasik',
  },
  {
    id: 4,
    name: 'Pompadour',
    description: 'Önde hacimli, dramatik ve cesur. Dikkat çekici bir stil arayanlar için.',
    category: 'Premium',
  },
  {
    id: 5,
    name: 'Buzz Cut',
    description: 'Minimalist ve bakımı kolay. Pratik ve maskülen bir tercih.',
    category: 'Minimal',
  },
  {
    id: 6,
    name: 'Textured Quiff',
    description: 'Öne doğru hacimli ve tekstürlü. Genç ve enerjik bir görünüm.',
    category: 'Modern',
  },
  {
    id: 7,
    name: 'Undercut',
    description: 'Üstte uzun, yanlarda keskin geçiş. Cesur ve trend bir seçim.',
    category: 'Modern',
  },
  {
    id: 8,
    name: 'Side Part',
    description: 'Klasik ayrımlı saç stili. Zarif ve profesyonel görünüm.',
    category: 'Klasik',
  },
]

export default function HairCatalog() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedStyle, setSelectedStyle] = useState<typeof hairstyles[0] | null>(null)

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
    <>
      <section id="katalog" ref={sectionRef} className="py-32 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-20">
            <span className="reveal opacity-0 inline-block text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">
              Saç Stili Kataloğu
            </span>
            <h2 className="reveal opacity-0 stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
              Stilinizi Seçin
            </h2>
            <p className="reveal opacity-0 stagger-2 mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Modern ve klasik saç stillerinden size en uygun olanını keşfedin
            </p>
          </div>

          {/* Styles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {hairstyles.map((style, index) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style)}
                className={`reveal opacity-0 stagger-${(index % 5) + 1} group relative aspect-[4/5] bg-secondary rounded-xl overflow-hidden border border-border hover:border-foreground/30 transition-all duration-500 hover:shadow-2xl hover:shadow-white/5 hover:-translate-y-1 text-left`}
              >
                {/* Placeholder pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-full bg-gradient-to-br from-secondary via-muted to-secondary" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl font-bold text-foreground/5">{style.id}</div>
                  </div>
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Text content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="inline-block px-2 py-1 text-[10px] tracking-wider uppercase bg-foreground/10 text-foreground/70 rounded-md mb-2">
                    {style.category}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-foreground transition-colors">
                    {style.name}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground/70 transition-colors">
                    <span>Detaylar</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedStyle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedStyle(null)}
        >
          <div
            className="relative w-full max-w-lg bg-card rounded-2xl border border-border p-8 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedStyle(null)}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block px-3 py-1 text-xs tracking-wider uppercase bg-secondary text-foreground/70 rounded-full mb-4">
              {selectedStyle.category}
            </span>

            <h3 className="text-3xl font-bold text-foreground mb-4">{selectedStyle.name}</h3>

            <p className="text-muted-foreground leading-relaxed mb-8">
              {selectedStyle.description}
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setSelectedStyle(null)
                  const element = document.querySelector('#iletisim')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="flex-1 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/90 transition-colors"
              >
                Bu Stili İste
              </button>
              <button
                onClick={() => setSelectedStyle(null)}
                className="px-6 py-3 bg-secondary text-foreground text-sm font-medium rounded-full hover:bg-secondary/80 transition-colors"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
