import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/hooks/useCart";
import { Plus } from "lucide-react";

import chairImg from "@/assets/product-chair.jpg";
import chairAlt from "@/assets/product-chair-alt.jpg";
import sofaImg from "@/assets/product-sofa.jpg";
import sofaAlt from "@/assets/product-sofa-alt.jpg";
import tableImg from "@/assets/product-table.jpg";
import tableAlt from "@/assets/product-table-alt.jpg";
import lampImg from "@/assets/product-lamp.jpg";
import lampAlt from "@/assets/product-lamp-alt.jpg";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  imageAlt: string;
  badge?: "New" | "Eco-Friendly";
}

const products: Product[] = [
  { id: "1", name: "Noma Dining Chair", price: 480, image: chairImg, imageAlt: chairAlt, badge: "Eco-Friendly" },
  { id: "2", name: "Haven Sofa", price: 3200, image: sofaImg, imageAlt: sofaAlt, badge: "New" },
  { id: "3", name: "Mori Coffee Table", price: 1150, image: tableImg, imageAlt: tableAlt, badge: "Eco-Friendly" },
  { id: "4", name: "Lumière Floor Lamp", price: 720, image: lampImg, imageAlt: lampAlt, badge: "New" },
];

const ProductCard = ({ product }: { product: Product }) => {
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden bg-secondary aspect-[3/4]">
        <img
          src={hovered ? product.imageAlt : product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm text-foreground text-xs tracking-[0.15em] uppercase px-3 py-1.5">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => addItem({ id: product.id, name: product.name, price: product.price })}
          className="absolute bottom-4 left-4 right-4 bg-primary/90 backdrop-blur-sm text-primary-foreground py-3 text-sm tracking-[0.15em] uppercase flex items-center justify-center gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
        >
          <Plus size={16} />
          Quick Add
        </button>
      </div>
      <div className="mt-4 space-y-1">
        <h3 className="text-sm tracking-wide text-foreground">{product.name}</h3>
        <p className="text-sm text-muted-foreground">${product.price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
};

const ProductGrid = () => {
  return (
    <section id="collection" className="py-24 lg:py-32 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">The Collection</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-foreground">Pieces That Endure</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
