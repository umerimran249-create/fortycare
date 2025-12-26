import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Product } from '../types'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setIsLoading(true)
      const { data, error: fetchError } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*)
        `)
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setProducts(data || [])
    } catch (err: any) {
      setError(err.message || 'Failed to load products')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error loading products: {error}</p>
          <button onClick={loadProducts} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Banner Section */}
      <section className="relative h-64 bg-gradient-to-b from-terracotta-100 to-cream-50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1920&h=500&fit=crop"
            alt="Care packages"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-terracotta-900/20 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-warm-900 mb-4 drop-shadow-lg">
            Care Packages
          </h1>
          <p className="text-lg text-warm-800 max-w-2xl mx-auto drop-shadow-md">
            Thoughtfully curated packages to support you during the first forty days
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-warm-600 text-lg">No products available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const primaryImage = product.images?.find((img) => img.is_primary) || product.images?.[0]
            
            return (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                className="group card hover:shadow-lg transition-shadow duration-200"
              >
                <div className="aspect-square bg-warm-100 rounded-lg mb-4 overflow-hidden">
                  {primaryImage ? (
                    <img
                      src={primaryImage.image_url}
                      alt={primaryImage.alt_text || product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-warm-400">
                      No image
                    </div>
                  )}
                </div>
                <h3 className="font-serif text-xl font-semibold text-warm-900 mb-2 group-hover:text-terracotta-600 transition-colors">
                  {product.name}
                </h3>
                {product.short_description && (
                  <p className="text-warm-600 text-sm mb-4 line-clamp-2">
                    {product.short_description}
                  </p>
                )}
                <p className="font-serif text-2xl font-bold text-terracotta-700">
                  ${product.price.toFixed(2)}
                </p>
              </Link>
            )
          })}
        </div>
      )}
      </div>
    </div>
  )
}

