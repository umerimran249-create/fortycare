import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Cart() {
  const { items, isLoading, loadCart, removeItem, updateQuantity, getTotal } = useCartStore()
  const { user } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    loadCart(user?.id)
  }, [loadCart, user?.id])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>
    )
  }

  const total = getTotal()
  const shipping = total > 0 ? 10 : 0 // $10 flat rate shipping
  const finalTotal = total + shipping

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl font-bold text-warm-900 mb-8">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingBag className="w-16 h-16 text-warm-300 mx-auto mb-4" />
          <p className="text-warm-600 text-lg mb-4">Your cart is empty</p>
          <Link to="/shop" className="btn-primary inline-block">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const product = item.product
              if (!product) return null

              const primaryImage = product.images?.find((img) => img.is_primary) || product.images?.[0]

              return (
                <div key={item.id} className="card flex flex-col sm:flex-row gap-4">
                  <Link
                    to={`/product/${product.slug}`}
                    className="flex-shrink-0 w-full sm:w-32 h-32 bg-warm-100 rounded-lg overflow-hidden"
                  >
                    {primaryImage ? (
                      <img
                        src={primaryImage.image_url}
                        alt={primaryImage.alt_text || product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-warm-400 text-sm">
                        No image
                      </div>
                    )}
                  </Link>

                  <div className="flex-grow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-grow">
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-serif text-xl font-semibold text-warm-900 hover:text-terracotta-600 transition-colors block mb-2"
                      >
                        {product.name}
                      </Link>
                      <p className="text-terracotta-700 font-semibold">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 border border-warm-300 rounded-md">
                        <button
                          onClick={() => updateQuantity(product.id, item.quantity - 1, user?.id)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-warm-50 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, item.quantity + 1, user?.id)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-warm-50 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(product.id, user?.id)}
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="text-right sm:ml-4">
                      <p className="font-semibold text-warm-900">
                        ${(product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="font-serif text-2xl font-bold text-warm-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-warm-700">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-warm-700">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="border-t border-warm-200 pt-4 flex justify-between font-semibold text-lg text-warm-900">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="btn-primary w-full"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/shop"
                className="block text-center text-warm-700 hover:text-terracotta-600 mt-4 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

