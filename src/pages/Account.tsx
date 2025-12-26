import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { supabase } from '../lib/supabase'
import { Order, Address } from '../types'
import LoadingSpinner from '../components/LoadingSpinner'
import { Package, MapPin, User } from 'lucide-react'

export default function Account() {
  const { user, profile } = useAuthStore()
  const [orders, setOrders] = useState<Order[]>([])
  const [addresses, setAddresses] = useState<Address[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile'>('orders')

  useEffect(() => {
    if (user) {
      loadData()
    }
  }, [user])

  const loadData = async () => {
    try {
      setIsLoading(true)

      // Load orders
      const { data: ordersData } = await supabase
        .from('orders')
        .select(`
          *,
          items:order_items(*)
        `)
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })

      setOrders(ordersData || [])

      // Load addresses
      const { data: addressesData } = await supabase
        .from('addresses')
        .select('*')
        .eq('user_id', user?.id)
        .order('is_default', { ascending: false })

      setAddresses(addressesData || [])
    } catch (error) {
      console.error('Error loading account data:', error)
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl font-bold text-warm-900 mb-8">My Account</h1>

      {/* Tabs */}
      <div className="border-b border-warm-200 mb-8">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'orders'
                ? 'border-terracotta-600 text-terracotta-600'
                : 'border-transparent text-warm-600 hover:text-warm-900'
            }`}
          >
            <Package className="w-5 h-5 inline mr-2" />
            Orders
          </button>
          <button
            onClick={() => setActiveTab('addresses')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'addresses'
                ? 'border-terracotta-600 text-terracotta-600'
                : 'border-transparent text-warm-600 hover:text-warm-900'
            }`}
          >
            <MapPin className="w-5 h-5 inline mr-2" />
            Addresses
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'profile'
                ? 'border-terracotta-600 text-terracotta-600'
                : 'border-transparent text-warm-600 hover:text-warm-900'
            }`}
          >
            <User className="w-5 h-5 inline mr-2" />
            Profile
          </button>
        </nav>
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          {orders.length === 0 ? (
            <div className="card text-center py-12">
              <Package className="w-16 h-16 text-warm-300 mx-auto mb-4" />
              <p className="text-warm-600 text-lg mb-4">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="card">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <p className="font-serif text-xl font-bold text-warm-900">
                        {order.order_number}
                      </p>
                      <p className="text-warm-600 text-sm">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="mt-2 sm:mt-0">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-warm-100 text-warm-800'
                      }`}>
                        {order.status}
                      </span>
                      <p className="text-warm-900 font-semibold mt-2">
                        ${order.total_amount.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-warm-200 pt-4">
                    <div className="space-y-2">
                      {order.items?.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-warm-700">
                            {item.product_name} × {item.quantity}
                          </span>
                          <span className="text-warm-900 font-medium">
                            ${item.subtotal.toFixed(2)}
                          </span>
                        </div>
                      ))}
                      {order.items && order.items.length > 3 && (
                        <p className="text-warm-600 text-sm">
                          +{order.items.length - 3} more item(s)
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Addresses Tab */}
      {activeTab === 'addresses' && (
        <div>
          {addresses.length === 0 ? (
            <div className="card text-center py-12">
              <MapPin className="w-16 h-16 text-warm-300 mx-auto mb-4" />
              <p className="text-warm-600 text-lg mb-4">No saved addresses</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((address) => (
                <div key={address.id} className="card">
                  {address.is_default && (
                    <span className="inline-block bg-terracotta-100 text-terracotta-700 text-xs font-medium px-2 py-1 rounded mb-2">
                      Default
                    </span>
                  )}
                  <p className="font-semibold text-warm-900 mb-2">{address.full_name}</p>
                  <p className="text-warm-700 text-sm">
                    {address.address_line1}
                    {address.address_line2 && <>, {address.address_line2}</>}
                  </p>
                  <p className="text-warm-700 text-sm">
                    {address.city}, {address.state} {address.postal_code}
                  </p>
                  <p className="text-warm-700 text-sm">{address.country}</p>
                  {address.phone && (
                    <p className="text-warm-700 text-sm mt-2">{address.phone}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="card max-w-2xl">
          <h2 className="font-serif text-2xl font-bold text-warm-900 mb-6">Profile Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-warm-900 font-medium mb-2">Email</label>
              <p className="text-warm-700">{user?.email || 'Not set'}</p>
            </div>
            <div>
              <label className="block text-warm-900 font-medium mb-2">Full Name</label>
              <p className="text-warm-700">{profile?.full_name || 'Not set'}</p>
            </div>
            <div>
              <label className="block text-warm-900 font-medium mb-2">Account Created</label>
              <p className="text-warm-700">
                {profile?.created_at
                  ? new Date(profile.created_at).toLocaleDateString()
                  : 'Not available'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

