import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProduct } from '@/lib/api';

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

// Si el producto no existe, muestra not-found.tsx; si existe, lo devuelve.
async function loadProduct(id: string) {
  const product = await getProduct(id);
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await loadProduct(id);

  return {
    title: `${product.title} | PartsBase`,
    description: product.description.slice(0, 155),
    alternates: { canonical: `/products/${id}` },
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.thumbnail],
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<p role="status">Cargando el producto…</p>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await loadProduct(id);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.thumbnail,
    brand: product.brand,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: product.price,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1>{product.title}</h1>
      <Image src={product.thumbnail} alt={product.title} width={300} height={300} priority />
      <p>{product.description}</p>
      <p>
        <strong>Precio:</strong> {price}
      </p>
      <p>{product.stock > 0 ? `En stock: ${product.stock} unidades` : 'Sin stock'}</p>
      {product.brand && <p>Marca: {product.brand}</p>}
    </main>
  );
}