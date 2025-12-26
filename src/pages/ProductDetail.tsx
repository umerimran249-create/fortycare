import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Product } from '../types'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import LoadingSpinner from '../components/LoadingSpinner'
import { Plus, Minus, ShoppingCart } from 'lucide-react'

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const { addItem } = useCartStore()
  const { user } = useAuthStore()

  useEffect(() => {
    if (slug) {
      loadProduct(slug)
    }
  }, [slug])

  const loadProduct = async (productSlug: string) => {
    try {
      setIsLoading(true)
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*)
        `)
        .eq('slug', productSlug)
        .eq('is_active', true)
        .single()

      if (error) throw error
      setProduct(data)
    } catch (err: any) {
      console.error('Error loading product:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddToCart = async () => {
    if (!product) return

    await addItem(product, quantity, user?.id)
    navigate('/cart')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="text-center">
          <p className="text-warm-600 text-lg mb-4">Product not found</p>
          <button onClick={() => navigate('/shop')} className="btn-primary">
            Back to Shop
          </button>
        </div>
      </div>
    )
  }

  const images = product.images || []
  const displayImage = images[selectedImageIndex] || images[0]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square bg-warm-100 rounded-lg overflow-hidden mb-4">
            {displayImage ? (
              <img
                src={displayImage.image_url}
                alt={displayImage.alt_text || product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-warm-400">
                No image
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square bg-warm-100 rounded-lg overflow-hidden border-2 ${
                    selectedImageIndex === index
                      ? 'border-terracotta-600'
                      : 'border-transparent'
                  }`}
                >
                  <img
                    src={image.image_url}
                    alt={image.alt_text || product.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-warm-900 mb-4">
            {product.name}
          </h1>
          <p className="text-3xl font-bold text-terracotta-700 mb-6">
            ${product.price.toFixed(2)}
          </p>

          {product.description && (
            <div className="prose max-w-none mb-8 text-warm-700">
              <p className="text-lg leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          )}

          <div className="mb-8">
            <label className="block text-warm-900 font-medium mb-2">Quantity</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center border border-warm-300 rounded-md hover:bg-warm-50 transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center border border-warm-300 rounded-md hover:bg-warm-50 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock_quantity < quantity}
            className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Add to Cart</span>
          </button>

          {product.stock_quantity < quantity && (
            <p className="text-red-600 mt-2 text-sm">
              Only {product.stock_quantity} available in stock
            </p>
          )}

          {product.stock_quantity > 0 && product.stock_quantity <= 5 && (
            <p className="text-warm-600 mt-2 text-sm">
              Only {product.stock_quantity} left in stock
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

