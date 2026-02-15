import { motion } from "framer-motion";
import heroImage from "@/assets/hero-living-room.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row">
      {/* Image side */}
      <div className="lg:w-1/2 h-[50vh] lg:h-screen relative overflow-hidden">
        <img
          src={heroImage}
          alt="Modern minimalist living room with warm wood furniture and natural light"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-foreground/5" />
      </div>

      {/* Text side */}
      <div className="lg:w-1/2 flex items-center justify-center px-8 lg:px-16 py-20 lg:py-0">
        <div className="max-w-lg">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6"
          >
            Quiet Luxury · Sustainable Design
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-5xl lg:text-7xl leading-[1.1] text-foreground mb-6"
          >
            Crafted for Generations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg text-muted-foreground leading-relaxed mb-10"
          >
            Timeless furniture designed with intention, built from sustainably
            sourced materials that age beautifully alongside you.
          </motion.p>
          <motion.a
            href="#collection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="inline-block bg-primary text-primary-foreground px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
          >
            Shop Now
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
