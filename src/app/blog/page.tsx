import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog Inmobiliario | M.J. Gestión Inmobiliaria y Financiera",
  description:
    "Artículos, guías y consejos sobre el mercado inmobiliario en Tenerife y Canarias. Compra, venta, inversión y tendencias del sector.",
  openGraph: {
    title: "Blog Inmobiliario | M.J. Gestión Inmobiliaria y Financiera",
    description:
      "Artículos, guías y consejos sobre el mercado inmobiliario en Tenerife y Canarias.",
    type: "website",
  },
};

export default function BlogPage() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog Inmobiliario - M.J. Gestión Inmobiliaria",
    description:
      "Artículos y guías sobre el mercado inmobiliario en Tenerife y Canarias.",
    publisher: {
      "@type": "RealEstateAgent",
      name: "M.J. Gestión Inmobiliaria y Financiera",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Güímar",
        addressRegion: "Santa Cruz de Tenerife",
        addressCountry: "ES",
      },
    },
    blogPost: sortedPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      author: {
        "@type": "Organization",
        name: post.author,
      },
      url: `/blog/${post.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-dark-deep to-dark">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-display text-cream mb-4">
            Blog Inmobiliario
          </h1>
          <p className="text-cream-dark/70 text-lg max-w-2xl mx-auto">
            Guías, consejos y análisis del mercado inmobiliario en Tenerife y
            Canarias. Tu fuente de información para tomar las mejores decisiones.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-cream">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative h-52 bg-dark/10 overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                </Link>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-dark/50 mb-3">
                    <time dateTime={post.publishedAt}>
                      {new Date(post.publishedAt).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span>·</span>
                    <span>{post.readingTime} min de lectura</span>
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-lg font-display text-dark mb-2 group-hover:text-gold transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-dark/60 text-sm line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gold/10 text-gold-dark px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dark-deep">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-display text-cream mb-4">
            ¿Necesitas asesoramiento personalizado?
          </h2>
          <p className="text-cream-dark/60 mb-8 max-w-xl mx-auto">
            Nuestro equipo está a tu disposición para resolver cualquier duda
            sobre compra, venta o inversión inmobiliaria en Tenerife.
          </p>
          <Link
            href="/contacto"
            className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Contactar con nosotras
          </Link>
        </div>
      </section>
    </>
  );
}
