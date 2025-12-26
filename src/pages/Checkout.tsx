import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import { supabase } from '../lib/supabase'
import { CheckoutFormData } from '../types'
import { Truck, Building2, CheckCircle } from 'lucide-react'

const checkoutSchema = z.object({
  email: z.string().email('Invalid email address'),
  full_name: z.string().min(2, 'Full name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  address_line1: z.string().min(5, 'Address is required'),
  address_line2: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  postal_code: z.string().min(5, 'Postal code is required'),
  country: z.string().min(2, 'Country is required'),
  save_address: z.boolean().optional(),
})

type PaymentMethod = 'cod' | 'bank_transfer'

export default function Checkout() {
  const navigate = useNavigate()
  const { items, getTotal, clearCart } = useCartStore()
  const { user } = useAuthStore()
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      country: 'United States',
      email: user?.email || '',
    },
  })

  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart')
    }
  }, [items, navigate])

  const onSubmit = async (data: CheckoutFormData) => {
    setIsProcessing(true)
    setError(null)

    try {
      const subtotal = getTotal()
      const shipping = 10
      const total = subtotal + shipping

      // Create order in database
      const orderData = {
        user_id: user?.id || null,
        order_number: `FFC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        status: 'pending' as const,
        total_amount: total,
        shipping_amount: shipping,
        subtotal,
        email: data.email,
        phone: data.phone,
        payment_method: paymentMethod,
        shipping_address: {
          full_name: data.full_name,
          phone: data.phone,
          address_line1: data.address_line1,
          address_line2: data.address_line2 || '',
          city: data.city,
          state: data.state,
          postal_code: data.postal_code,
          country: data.country,
        },
        billing_address: {
          full_name: data.full_name,
          phone: data.phone,
          address_line1: data.address_line1,
          address_line2: data.address_line2 || '',
          city: data.city,
          state: data.state,
          postal_code: data.postal_code,
          country: data.country,
        },
      }

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single()

      if (orderError) throw orderError

      // Create order items
      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.product_id,
        product_name: item.product?.name || '',
        product_slug: item.product?.slug || '',
        product_image_url: item.product?.images?.[0]?.image_url || null,
        price: item.product?.price || 0,
        quantity: item.quantity,
        subtotal: (item.product?.price || 0) * item.quantity,
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsError) throw itemsError

      // Save address if user is logged in and requested
      if (user && data.save_address) {
        await supabase.from('addresses').insert({
          user_id: user.id,
          full_name: data.full_name,
          phone: data.phone,
          address_line1: data.address_line1,
          address_line2: data.address_line2,
          city: data.city,
          state: data.state,
          postal_code: data.postal_code,
          country: data.country,
          is_default: true,
        })
      }

      // Clear cart
      await clearCart(user?.id)

      // Redirect to confirmation
      navigate(`/order-confirmation/${order.id}`)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Order failed. Please try again.'
      setError(errorMessage)
      console.error('Checkout error:', err)
    } finally {
      setIsProcessing(false)
    }
  }

  const subtotal = getTotal()
  const shipping = 10
  const total = subtotal + shipping

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl font-bold text-warm-900 mb-8">Checkout</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Information */}
          <div className="card">
            <h2 className="font-serif text-2xl font-bold text-warm-900 mb-6">Shipping Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-warm-900 font-medium mb-2">Email</label>
                <input
                  type="email"
                  {...register('email')}
                  className="input-field"
                  defaultValue={user?.email || ''}
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-warm-900 font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  {...register('full_name')}
                  className="input-field"
                />
                {errors.full_name && (
                  <p className="text-red-600 text-sm mt-1">{errors.full_name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-warm-900 font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  {...register('phone')}
                  className="input-field"
                />
                {errors.phone && (
                  <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="block text-warm-900 font-medium mb-2">Address Line 1</label>
                <input
                  type="text"
                  {...register('address_line1')}
                  className="input-field"
                />
                {errors.address_line1 && (
                  <p className="text-red-600 text-sm mt-1">{errors.address_line1.message}</p>
                )}
              </div>

              <div>
                <label className="block text-warm-900 font-medium mb-2">Address Line 2 (Optional)</label>
                <input
                  type="text"
                  {...register('address_line2')}
                  className="input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-warm-900 font-medium mb-2">City</label>
                  <input
                    type="text"
                    {...register('city')}
                    className="input-field"
                  />
                  {errors.city && (
                    <p className="text-red-600 text-sm mt-1">{errors.city.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-warm-900 font-medium mb-2">State</label>
                  <input
                    type="text"
                    {...register('state')}
                    className="input-field"
                  />
                  {errors.state && (
                    <p className="text-red-600 text-sm mt-1">{errors.state.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-warm-900 font-medium mb-2">Postal Code</label>
                  <input
                    type="text"
                    {...register('postal_code')}
                    className="input-field"
                  />
                  {errors.postal_code && (
                    <p className="text-red-600 text-sm mt-1">{errors.postal_code.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-warm-900 font-medium mb-2">Country</label>
                  <input
                    type="text"
                    {...register('country')}
                    className="input-field"
                  />
                  {errors.country && (
                    <p className="text-red-600 text-sm mt-1">{errors.country.message}</p>
                  )}
                </div>
              </div>

              {user && (
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="save_address"
                    {...register('save_address')}
                    className="w-4 h-4 text-terracotta-600 border-warm-300 rounded focus:ring-terracotta-500"
                  />
                  <label htmlFor="save_address" className="ml-2 text-warm-700">
                    Save this address for future orders
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Payment Method */}
          <div className="card">
            <h2 className="font-serif text-2xl font-bold text-warm-900 mb-6">Payment Method</h2>
            
            <div className="space-y-4">
              {/* Cash on Delivery */}
              <label
                className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-terracotta-600 bg-terracotta-50'
                    : 'border-warm-300 hover:border-warm-400'
                }`}
              >
                <input
                  type="radio"
                  name="payment_method"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 w-4 h-4 text-terracotta-600 border-warm-300 focus:ring-terracotta-500"
                />
                <div className="ml-4 flex-1">
                  <div className="flex items-center">
                    <Truck className="w-6 h-6 text-terracotta-600 mr-2" />
                    <span className="font-semibold text-warm-900">Cash on Delivery</span>
                  </div>
                  <p className="text-warm-600 text-sm mt-1">
                    Pay with cash when your order is delivered to your doorstep. 
                    Please have the exact amount ready.
                  </p>
                  {paymentMethod === 'cod' && (
                    <div className="mt-3 p-3 bg-white rounded border border-terracotta-200">
                      <div className="flex items-center text-terracotta-700">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        <span className="text-sm font-medium">No additional charges for COD</span>
                      </div>
                    </div>
                  )}
                </div>
              </label>

              {/* Bank Transfer */}
              <label
                className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'bank_transfer'
                    ? 'border-terracotta-600 bg-terracotta-50'
                    : 'border-warm-300 hover:border-warm-400'
                }`}
              >
                <input
                  type="radio"
                  name="payment_method"
                  value="bank_transfer"
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={() => setPaymentMethod('bank_transfer')}
                  className="mt-1 w-4 h-4 text-terracotta-600 border-warm-300 focus:ring-terracotta-500"
                />
                <div className="ml-4 flex-1">
                  <div className="flex items-center">
                    <Building2 className="w-6 h-6 text-terracotta-600 mr-2" />
                    <span className="font-semibold text-warm-900">Online Bank Transfer</span>
                  </div>
                  <p className="text-warm-600 text-sm mt-1">
                    Transfer the amount directly to our bank account. 
                    Your order will be processed after payment confirmation.
                  </p>
                  {paymentMethod === 'bank_transfer' && (
                    <div className="mt-3 p-4 bg-white rounded border border-terracotta-200">
                      <p className="text-sm font-semibold text-warm-900 mb-2">Bank Details:</p>
                      <div className="space-y-1 text-sm text-warm-700">
                        <p><span className="font-medium">Bank Name:</span> First National Bank</p>
                        <p><span className="font-medium">Account Name:</span> First Forty Care LLC</p>
                        <p><span className="font-medium">Account Number:</span> 1234567890</p>
                        <p><span className="font-medium">Routing Number:</span> 021000021</p>
                        <p><span className="font-medium">SWIFT/BIC:</span> FNBKUS44</p>
                      </div>
                      <p className="text-xs text-warm-500 mt-3">
                        Please include your order number as payment reference.
                      </p>
                    </div>
                  )}
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <h2 className="font-serif text-2xl font-bold text-warm-900 mb-6">Order Summary</h2>
            
            {/* Order Items */}
            <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-warm-700">
                    {item.product?.name} × {item.quantity}
                  </span>
                  <span className="text-warm-900 font-medium">
                    ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="space-y-4 border-t border-warm-200 pt-4 mb-6">
              <div className="flex justify-between text-warm-700">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-warm-700">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="border-t border-warm-200 pt-4 flex justify-between font-semibold text-lg text-warm-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Method Summary */}
            <div className="bg-warm-50 rounded-lg p-3 mb-6">
              <p className="text-sm text-warm-600">
                <span className="font-medium">Payment:</span>{' '}
                {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}
              </p>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : 'Place Order'}
            </button>

            {paymentMethod === 'bank_transfer' && (
              <p className="text-xs text-warm-500 mt-3 text-center">
                You'll receive bank details and order confirmation via email.
              </p>
            )}
          </div>
        </div>
      </div>
    </form>
  )
}
