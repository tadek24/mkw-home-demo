"use client"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";

// Placeholder images for construction
const projects = [
  { id: 1, src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2670", title: "Rezydencja pod Lasem", category: "Wznoszenie Budynku" },
  { id: 2, src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=2370", title: "Apartament Modern", category: "Wznoszenie Budynku" },
  { id: 3, src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2670", title: "Willa Klasyczna", category: "Wznoszenie Budynku" },
  { id: 4, src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2670", title: "Mur Oporowy Żelbetowy", category: "Mur Oporowy" },
  { id: 5, src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=2670", title: "Budynek Usługowy", category: "Wznoszenie Budynków" },
  { id: 6, src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2662", title: "Elewacja Drewniana", category: "Elewacje i Ocieplenia" },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // SEO via regular head tags cannot be exported from client component directly
  // In a real app we would split the client part from the page.tsx component

  return (
    <div className="pt-20 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 mt-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Galeria Naszych <span className="text-primary-500">Realizacji</span>
          </h1>
          <p className="text-xl text-muted-foreground w-full max-w-2xl mx-auto">
            Przejrzyj nasze ostatnie projekty i zobacz, jak zmieniamy plany w rzeczywistość z niezwykłą dbałością o każdy detal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              key={project.id}
              className="group relative h-[300px] sm:h-[400px] overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => setSelectedImage(project.src)}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${project.src})` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              
              <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-primary-400 font-medium text-sm mb-1">{project.category}</p>
                <h3 className="text-white text-xl font-bold flex items-center justify-between">
                  {project.title}
                  <Maximize2 className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 lg:top-10 lg:right-10 text-white hover:text-primary-500 transition-colors bg-white/10 p-2 rounded-full backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Realizacja w powiększeniu"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
