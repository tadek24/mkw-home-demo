import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "Kontakt - M.K.W. HOME Firma Budowlana",
  description: "Skontaktuj się z firmą M.K.W. HOME. Zadzwoń, napisz email lub skorzystaj z formularza kontaktowego, aby otrzymać darmową wycenę remontu lub budowy.",
};

export default function ContactPage() {
  return (
    <div className="pt-20 pb-24 min-h-screen bg-zinc-50 dark:bg-black relative">
      {/* Decorative gradient */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-primary-900/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 mt-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Porozmawiajmy o <span className="text-primary-500">Twoim Projekcie</span>
          </h1>
          <p className="text-xl text-muted-foreground w-full max-w-2xl mx-auto">
            Masz pytania lub potrzebujesz darmowej wyceny? Skontaktuj się z nami bezpośrednio lub skorzystaj z poniższego formularza.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white dark:bg-zinc-950 p-8 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
              <h2 className="text-2xl font-bold mb-6">Dane Kontaktowe</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Siedziba</h3>
                    <p className="text-muted-foreground mt-1">ul. Przykładowa 1<br/>30-001 Kraków</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Telefon</h3>
                    <p className="text-muted-foreground mt-1">+48 000 000 000</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email</h3>
                    <p className="text-muted-foreground mt-1">kontakt@mkwhome.pl</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Godziny otwarcia</h3>
                    <p className="text-muted-foreground mt-1">Pon - Pt: 08:00 - 17:00<br/>Sob - Niedz: Zamknięte</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Embedded Google Maps Placeholder */}
            <div className="h-64 rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 relative group border border-zinc-200 dark:border-zinc-800">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"></div>
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="px-4 py-2 bg-zinc-950/80 backdrop-blur text-white rounded-lg font-medium text-sm border border-zinc-800">
                   Mapa dojazdu (Placeholder)
                 </div>
               </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white dark:bg-zinc-950 p-8 md:p-10 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl font-bold mb-2">Napisz do nas</h2>
            <p className="text-muted-foreground mb-8">Wypełnij formularz formularz, a skontaktujemy się z Tobą w ciągu 24 godzin.</p>
            <ContactForm />
          </div>

        </div>
      </div>
    </div>
  );
}
