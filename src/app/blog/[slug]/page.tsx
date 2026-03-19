import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { CONTACT } from "@/lib/types";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Artículo no encontrado" };

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [{ url: post.coverImage }],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const otherPosts = blogPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  // Schema.org Article
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
      url: "/",
    },
    publisher: {
      "@type": "RealEstateAgent",
      name: "M.J. Gestión Inmobiliaria y Financiera",
      logo: {
        "@type": "ImageObject",
        url: "/images/logo.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `/blog/${post.slug}`,
    },
  };

  // Schema.org FAQPage (for LLMOP / featured snippets)
  const faqJsonLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  // BreadcrumbList
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-dark-deep to-dark">
        <div className="container-custom max-w-4xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-cream-dark/50 mb-6">
            <Link href="/" className="hover:text-gold transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-gold transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-cream-dark/70 line-clamp-1">{post.title}</span>
          </nav>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display text-cream mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-cream-dark/60">
            <span>{post.author}</span>
            <span>·</span>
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
        </div>
      </section>

      {/* Cover Image */}
      <div className="relative h-64 md:h-96 bg-dark/20">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Article Content */}
      <article className="py-12 bg-cream">
        <div className="container-custom max-w-3xl">
          <div
            className="prose prose-lg max-w-none
              prose-headings:font-display prose-headings:text-dark
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-dark/70 prose-p:leading-relaxed
              prose-li:text-dark/70
              prose-strong:text-dark
              prose-a:text-gold hover:prose-a:text-gold-dark
              prose-ul:my-4 prose-li:my-1"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <div className="mt-10 pt-6 border-t border-dark/10">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm bg-gold/10 text-gold-dark px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-12 bg-white rounded-xl p-8 shadow-sm">
              <h2 className="text-2xl font-display text-dark mb-6">
                Preguntas frecuentes
              </h2>
              <div className="space-y-6">
                {post.faqs.map((faq, i) => (
                  <details
                    key={i}
                    className="group border-b border-dark/10 pb-4 last:border-0"
                  >
                    <summary className="cursor-pointer font-medium text-dark hover:text-gold transition-colors list-none flex items-start justify-between gap-4">
                      <span>{faq.question}</span>
                      <svg
                        className="w-5 h-5 shrink-0 mt-0.5 text-gold transition-transform group-open:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </summary>
                    <p className="mt-3 text-dark/60 leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <div className="mt-12 bg-dark-deep rounded-xl p-8 text-center">
            <h3 className="text-xl font-display text-cream mb-3">
              ¿Te ha resultado útil este artículo?
            </h3>
            <p className="text-cream-dark/60 mb-6 text-sm">
              Si tienes preguntas o necesitas asesoramiento personalizado,
              nuestro equipo está a tu disposición.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contacto"
                className="bg-gold hover:bg-gold-dark text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Contactar con nosotras
              </Link>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-cream-dark/30 text-cream hover:border-gold hover:text-gold px-6 py-3 rounded-lg font-medium transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {otherPosts.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container-custom">
            <h2 className="text-2xl font-display text-dark mb-8 text-center">
              Otros artículos que te pueden interesar
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {otherPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="group flex gap-4 bg-cream rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="relative w-28 h-28 shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src={related.coverImage}
                      alt={related.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="112px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-dark group-hover:text-gold transition-colors line-clamp-2 mb-2">
                      {related.title}
                    </h3>
                    <p className="text-dark/50 text-sm line-clamp-2">
                      {related.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
