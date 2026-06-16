import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type ProductCard = {
  title: string;
  href: string;
  description: string;
  image: string;
};

export function ProductCardGrid({ products }: { products: ProductCard[] }) {
  return (
    <div className="grid gap-px bg-rule sm:grid-cols-2">
      {products.map((product, index) => (
        <ScrollReveal key={product.href} delay={index * 0.06} className="bg-white">
          <Link
            href={product.href}
            className="group flex h-full flex-col transition-colors hover:bg-foreground/[0.02]"
          >
            <div className="relative aspect-[16/10] border-b border-rule bg-gray-50">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-h4 text-accent-dark group-hover:text-accent transition-colors">
                {product.title}
              </h3>
              <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-foreground/70">
                {product.description}
              </p>
              <span className="mt-6 text-caption text-accent">Learn more →</span>
            </div>
          </Link>
        </ScrollReveal>
      ))}
    </div>
  );
}

export function RelatedProducts({
  products,
}: {
  products: { title: string; href: string }[];
}) {
  return (
    <div className="mt-16 border-t border-rule pt-12">
      <h2 className="text-h4 text-accent-dark">Related Products</h2>
      <ul className="mt-6 flex flex-wrap gap-px bg-rule">
        {products.map((product) => (
          <li key={product.href} className="bg-white">
            <Link
              href={product.href}
              className="inline-flex px-5 py-3 text-caption text-foreground transition-colors hover:bg-accent-dark hover:text-white"
            >
              {product.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
