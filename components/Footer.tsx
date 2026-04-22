import Link from "next/link";
import { HardHat, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
          
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <HardHat className="h-8 w-8 text-primary-500" />
              <span className="font-bold text-2xl tracking-tighter text-white">
                M.K.W. HOME
              </span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
              Eksperci w zaawansowanych konstrukcjach budowlanych. Wznosimy budynki i opadamy na mocnych fundamentach, na długie lata.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Szybkie linki</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm hover:text-primary-500 transition-colors">Strona Główna</Link>
              </li>
              <li>
                <Link href="/o-nas" className="text-sm hover:text-primary-500 transition-colors">O Nas</Link>
              </li>
              <li>
                <Link href="/galeria" className="text-sm hover:text-primary-500 transition-colors">Galeria Realizacji</Link>
              </li>
              <li>
                <Link href="/kontakt" className="text-sm hover:text-primary-500 transition-colors">Kontakt</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Nasze Specjalizacje</h3>
            <ul className="space-y-3">
              <li className="text-sm text-zinc-400 cursor-default">Wznoszenie Budynków</li>
              <li className="text-sm text-zinc-400 cursor-default">Elewacje i Ocieplenia</li>
              <li className="text-sm text-zinc-400 cursor-default">Budowa Murów Oporowych</li>
              <li className="text-sm text-zinc-400 cursor-default">Prace Żelbetowe</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Kontakt</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary-500 shrink-0" />
                <span className="text-sm text-zinc-400">ul. Przykładowa 1<br/>30-001 Kraków</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-500 shrink-0" />
                <span className="text-sm text-zinc-400">+48 000 000 000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-500 shrink-0" />
                <span className="text-sm text-zinc-400">kontakt@mkwhome.pl</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} M.K.W. HOME Firma Budowlana. Wszystkie prawa zastrzeżone.
          </p>
          <div className="flex gap-4">
            {/* Social media placeholders */}
            <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 hover:border-primary-500 flex items-center justify-center cursor-pointer transition-colors">
              <span className="text-xs font-bold font-mono">FB</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 hover:border-primary-500 flex items-center justify-center cursor-pointer transition-colors">
              <span className="text-xs font-bold font-mono">IG</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
