import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Order } from '../types'
import LoadingSpinner from '../components/LoadingSpinner'
import { CheckCircle, Truck, Building2, Copy, Check } from 'lucide-react'

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>()
  const [order, setOrder] = useState<Order | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (orderId) {
      loadOrder(orderId)
    }
  }, [orderId])

  const loadOrder = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          items:order_items(*)
        `)
        .eq('id', id)
        .single()

      if (error) throw error
      setOrder(data)
    } catch (err) {
      console.error('Error loading order:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const copyOrderNumber = () => {
    if (order?.order_number) {
      navigator.clipboard.writeText(order.order_number)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const getPaymentMethodLabel = (method: string | undefined) => {
    switch (method) {
      case 'cod': return 'Cash on Delivery'
      case 'bank_transfer': return 'Bank Transfer'
      default: return method || 'N/A'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="text-center">
          <p className="text-warm-600 text-lg mb-4">Order not found</p>
          <Link to="/" className="btn-primary">
            Return Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h1 className="font-serif text-4xl font-bold text-warm-900 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-warm-600">
          Thank you for your order. We'll send you a confirmation email shortly.
        </p>
      </div>

      <div className="card mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start mb-6">
          <div>
            <p className="text-warm-600 text-sm mb-1">Order Number</p>
            <div className="flex items-center space-x-2">
              <p className="font-serif text-xl font-bold text-warm-900">{order.order_number}</p>
              <button
                onClick={copyOrderNumber}
                className="text-warm-500 hover:text-terracotta-600 transition-colors"
                title="Copy order number"
              >
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="text-right mt-4 sm:mt-0">
            <p className="text-warm-600 text-sm mb-1">Status</p>
            <p className="font-semibold text-terracotta-700 capitalize">{order.status}</p>
          </div>
        </div>

        {/* Payment Method Info */}
        <div className="bg-warm-50 rounded-lg p-4 mb-6">
          <div className="flex items-center mb-2">
            {order.payment_method === 'cod' ? (
              <Truck className="w-5 h-5 text-terracotta-600 mr-2" />
            ) : (
              <Building2 className="w-5 h-5 text-terracotta-600 mr-2" />
            )}
            <p className="font-semibold text-warm-900">
              Payment Method: {getPaymentMethodLabel(order.payment_method)}
            </p>
          </div>
          
          {order.payment_method === 'cod' && (
            <p className="text-warm-700 text-sm">
              Please have <span className="font-semibold">${Number(order.total_amount).toFixed(2)}</span> ready 
              when your order arrives. Our delivery partner will collect the payment.
            </p>
          )}
          
          {order.payment_method === 'bank_transfer' && (
            <div className="text-sm text-warm-700">
              <p className="mb-2">Please transfer <span className="font-semibold">${Number(order.total_amount).toFixed(2)}</span> to:</p>
              <div className="bg-white rounded p-3 border border-warm-200">
                <p><span className="font-medium">Bank Name:</span> First National Bank</p>
                <p><span className="font-medium">Account Name:</span> First Forty Care LLC</p>
                <p><span className="font-medium">Account Number:</span> 1234567890</p>
                <p><span className="font-medium">Routing Number:</span> 021000021</p>
                <p><span className="font-medium">Reference:</span> {order.order_number}</p>
              </div>
              <p className="mt-2 text-warm-600">
                Your order will be processed once payment is confirmed.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-warm-200 pt-6">
          <h2 className="font-serif text-xl font-bold text-warm-900 mb-4">Order Items</h2>
          <div className="space-y-4">
            {order.items?.map((item) => (
              <div key={item.id} className="flex justify-between items-start">
                <div className="flex gap-4">
                  {item.product_image_url && (
                    <img
                      src={item.product_image_url}
                      alt={item.product_name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-warm-900">{item.product_name}</p>
                    <p className="text-warm-600 text-sm">Quantity: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold text-warm-900">${Number(item.subtotal).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-warm-200 pt-6 mt-6">
          <div className="space-y-2">
            <div className="flex justify-between text-warm-700">
              <span>Subtotal</span>
              <span>${Number(order.subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-warm-700">
              <span>Shipping</span>
              <span>${Number(order.shipping_amount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg text-warm-900 pt-2 border-t border-warm-200">
              <span>Total</span>
              <span>${Number(order.total_amount).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="font-serif text-xl font-bold text-warm-900 mb-4">Shipping Address</h2>
        <div className="text-warm-700">
          <p className="font-semibold">{order.shipping_address.full_name}</p>
          <p>{order.shipping_address.address_line1}</p>
          {order.shipping_address.address_line2 && (
            <p>{order.shipping_address.address_line2}</p>
          )}
          <p>
            {order.shipping_address.city}, {order.shipping_address.state}{' '}
            {order.shipping_address.postal_code}
          </p>
          <p>{order.shipping_address.country}</p>
          {order.phone && <p className="mt-2">📞 {order.phone}</p>}
        </div>
      </div>

      <div className="text-center mt-8 space-y-4">
        <Link to="/shop" className="btn-primary inline-block">
          Continue Shopping
        </Link>
        <p className="text-warm-600 text-sm">
          Questions about your order? Contact us at support@firstfortycare.com
        </p>
      </div>
    </div>
  )
}
