import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Hammer, CheckCircle2, Building, ShieldCheck, Mountain, Star } from "lucide-react";

export const metadata = {
  title: "M.K.W. HOME - Profesjonalne Usługi Budowlane i Ciężkie Konstrukcje",
  description: "Wznoszenie budynków, elewacje, ocieplenia i budowa murów oporowych. M.K.W. HOME to zaufany ekspert w zakresie zaawansowanych robót budowlanych.",
};

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 z-0">
          <Image
            src="/image.webp"
            alt="Profesjonalne działy budowy i fundamenty M.K.W. HOME"
            fill
            priority
            quality={90}
            className="object-cover opacity-40 mix-blend-overlay"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-0"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-8 border border-white/10">
            <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
            <span className="text-sm font-medium text-zinc-300">Specjaliści Budownictwa Konstrukcyjnego</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 max-w-4xl">
            Profesjonalne usługi<br />
            <span className="text-gradient hover:scale-105 transition-transform duration-500 inline-block">budowlane od fundamentów.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mb-10 leading-relaxed">
            Eksperci w budownictwie ciężkim. Zajmujemy się wznoszeniem budynków, kompleksowymi elewacjami i ociepleniami oraz precyzyjną budową murów oporowych.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/kontakt" className="h-14 px-8 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/20">
              Darmowa Wycena <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/galeria" className="h-14 px-8 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-white rounded-full font-semibold flex items-center justify-center transition-all transform hover:-translate-y-1">
              Zobacz Realizacje
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES SUMMARY */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Główne Filary Działalności</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Specjalizujemy się wyłącznie w profesjonalnych robotach budowlano-konstrukcyjnych, oferując niezrównaną jakość, solidność i stabilność.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Building,
                title: "Wznoszenie Budynków",
                desc: "Budowa domów jednorodzinnych oraz obiektów usługowych. Wykonujemy prace ziemne, fundamenty, ściany nośne i stropy z utrzymaniem pełnych standardów budowlanych."
              },
              {
                icon: ShieldCheck,
                title: "Elewacje i Ocieplenia",
                desc: "Nowoczesne elewacje budynków i termomodernizacja. Skupiamy się na efektywności energetycznej wykorzystując najlepsze izolatory ciepła by zwiększyć standard obiektu."
              },
              {
                icon: Mountain,
                title: "Mury Oporowe",
                desc: "Specjalistyczne prace przy niwelacji terenu trudnego. Budujemy bezpieczne i estetyczne konstrukcje oporowe z naciskiem na inżynierię strukturalną."
              }
            ].map((service, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-primary-500 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-500 transition-all">
                  <service.icon className="h-7 w-7 text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-zinc-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-900/10 blur-3xl rounded-full translate-x-1/3 -translate-y-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Dlaczego warto wybrać ekspertów strukturalnych?</h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                Łączymy precyzję inżynieryjną zdolną wytrzymać dekady z wysoce selekcjonowanymi materiałami. M.K.W. HOME to partner, w którym bezpieczeństwo idzie ramię w ramię z solidnością ciężkiego budownictwa.
              </p>
              <ul className="space-y-4">
                {[
                  "Gwarancja stabilności konstrukcyjnej",
                  "Wykorzystanie innowacyjnych systemów hydro- i termoizolacji",
                  "Przejrzyste systemy kosztorysowania obiektów",
                  "Brak ukrytych kosztów – pełne wsparcie techniczne na każdym etapie"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary-500 shrink-0" />
                    <span className="text-zinc-200 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
               <Image
                 src="/image.webp"
                 alt="Prace Budowlane M.K.W. HOME"
                 fill
                 quality={80}
                 className="object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-16">Opinie Niezależnych Inwestorów</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Profesjonalnie zrealizowana budowa naszego budynku usługowego w Krakowie. Fachowcy od spraw niwelacji terenu i wylania potężnych fundamentów.",
              "Termomodernizacja mojego starego domu jednorodzinnego to był strzał w dziesiątkę. Elewacja prezentuje się świetnie, a rachunki za prąd mocno spadły.",
              "Mur oporowy na bardzo nachylonej działce wygląda nie tylko estetycznie, ale jest niesamowicie wytrzymały. Ekipa godna najwyższego polecenia."
            ].map((text, i) => (
              <div key={i} className="p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-left">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(star => <Star key={star} className="h-5 w-5 fill-primary-500 text-primary-500" />)}
                </div>
                <p className="text-muted-foreground italic mb-6">"{text}"</p>
                <div className="font-bold">Klient Zadowolony {i+1}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
