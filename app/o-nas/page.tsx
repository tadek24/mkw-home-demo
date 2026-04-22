import Link from "next/link";
import { ArrowRight, Trophy, Users, History, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "O Nas - M.K.W. HOME Firma Budowlana",
  description: "Poznaj historię, misję i wartości firmy budowlanej M.K.W. HOME. Zaufanie, doświadczenie i pasja do budowania.",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Intro Section */}
      <section className="py-24 bg-zinc-50 dark:bg-zinc-900/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-100 dark:bg-primary-900/10 blur-3xl opacity-50 rounded-bl-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Odkryj prawdziwą <span className="text-primary-500">jakość wykonania</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Jesteśmy zespołem profesjonalnych fachowców budowlanych, dla których nie ma rzeczy niemożliwych. Naszą misją jest kreowanie przestrzeni, które odpowiadają najwyższym standardom estetycznym i technicznym.
            </p>
          </div>
        </div>
      </section>

      {/* Values & Mission */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Trophy,
                title: "Doświadczenie",
                desc: "Setki zrealizowanych projektów w obszarze ciężkich konstrukcji budowlanych."
              },
              {
                icon: ShieldCheck,
                title: "Gwarancja",
                desc: "10-letnia gwarancja na wszystkie wykonane konstrukcje."
              },
              {
                icon: Users,
                title: "Zaufanie",
                desc: "Relacje z Klientami opieramy na szczerości i przejrzystości wycen."
              },
              {
                icon: History,
                title: "Terminowość",
                desc: "Szanujemy Twój czas. Harmonogram to dla nas świętość."
              }
            ].map((value, i) => (
              <div key={i} className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-950 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center mb-6">
                  <value.icon className="h-6 w-6 text-primary-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-zinc-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Gotowy na zmianę swojego otoczenia?</h2>
          <p className="text-zinc-400 mb-8 text-lg">Skontaktuj się z nami i dowiedz się, jak możemy przekształcić Twoje pomysły w rzeczywistość.</p>
          <Link href="/kontakt" className="inline-flex h-14 px-8 items-center bg-primary-500 hover:bg-primary-600 rounded-full font-semibold transition-colors">
            Skontaktuj się z nami
          </Link>
        </div>
      </section>
    </div>
  );
}
