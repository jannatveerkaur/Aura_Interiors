import { motion } from "framer-motion";
import storyImage from "@/assets/story-craftsmanship.jpg";

const StorySection = () => {
  return (
    <section id="process" className="py-24 lg:py-32 px-6 bg-secondary">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6">
              Our Process
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground leading-tight mb-8">
              From Forest to Living Room
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Every piece begins with responsibly sourced hardwoods from managed
                forests across Scandinavia and North America. We work directly with
                forestry cooperatives to ensure every tree harvested is replaced
                threefold.
              </p>
              <p>
                Our artisans shape each piece by hand in our workshops, using
                time-honored joinery techniques that eliminate the need for
                synthetic adhesives. The result is furniture that grows more
                beautiful with age — developing a rich patina that tells your
                story.
              </p>
            </div>
            <div className="mt-10 flex gap-12">
              <div>
                <p className="font-serif text-3xl text-foreground">12+</p>
                <p className="text-sm text-muted-foreground mt-1">Years of Craft</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground">3x</p>
                <p className="text-sm text-muted-foreground mt-1">Tree Replanting</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground">0</p>
                <p className="text-sm text-muted-foreground mt-1">Synthetic Glues</p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <img
              src={storyImage}
              alt="Artisan hand-crafting wood furniture in workshop"
              className="w-full aspect-[4/5] object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
