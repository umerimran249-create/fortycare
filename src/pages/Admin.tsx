import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Product, Order } from '../types'
import LoadingSpinner from '../components/LoadingSpinner'
import { Plus, Edit, Trash2, Package, Eye, X, ChevronDown, ChevronUp, Mail } from 'lucide-react'

interface Contact {
  id: string
  name: string
  email: string
  phone: string | null
  subject: string
  message: string
  status: string
  created_at: string
  updated_at: string
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'contacts'>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showProductModal, setShowProductModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)
  const [expandedContact, setExpandedContact] = useState<string | null>(null)

  useEffect(() => {
    loadData()
  }, [activeTab])

  const loadData = async () => {
    setIsLoading(true)
    try {
      if (activeTab === 'products') {
        const { data, error } = await supabase
          .from('products')
          .select(`
            *,
            images:product_images(*)
          `)
          .order('created_at', { ascending: false })
        
        if (error) {
          console.error('Error fetching products:', error)
        }
        setProducts(data || [])
      } else if (activeTab === 'orders') {
        const { data, error } = await supabase
          .from('orders')
          .select(`
            *,
            items:order_items(*)
          `)
          .order('created_at', { ascending: false })
        
        if (error) {
          console.error('Error fetching orders:', error)
          alert('Error loading orders: ' + error.message)
        } else {
          console.log('Orders loaded:', data?.length || 0)
        }
        setOrders(data || [])
      } else if (activeTab === 'contacts') {
        const { data, error } = await supabase
          .from('contacts')
          .select('*')
          .order('created_at', { ascending: false })
        
        if (error) {
          console.error('Error fetching contacts:', error)
        }
        setContacts(data || [])
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return

    try {
      const { error } = await supabase.from('products').delete().eq('id', id)
      if (error) throw error
      loadData()
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Failed to delete product')
    }
  }

  const handleUpdateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId)

      if (error) throw error
      
      // Update local state immediately for better UX
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ))
    } catch (error) {
      console.error('Error updating order:', error)
      alert('Failed to update order status')
    }
  }

  const handleUpdateContactStatus = async (contactId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('contacts')
        .update({ status: newStatus })
        .eq('id', contactId)

      if (error) throw error
      
      setContacts(contacts.map(contact => 
        contact.id === contactId ? { ...contact, status: newStatus } : contact
      ))
    } catch (error) {
      console.error('Error updating contact:', error)
      alert('Failed to update contact status')
    }
  }

  const getStatusBadgeColor = (status: Order['status']) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800'
      case 'shipped': return 'bg-blue-100 text-blue-800'
      case 'processing': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-warm-100 text-warm-800'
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-serif text-4xl font-bold text-warm-900">Admin Panel</h1>
      </div>

      {/* Tabs */}
      <div className="border-b border-warm-200 mb-8">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('products')}
            className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'products'
                ? 'border-terracotta-600 text-terracotta-600'
                : 'border-transparent text-warm-600 hover:text-warm-900'
            }`}
          >
            <Package className="w-5 h-5 mr-2" />
            Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'orders'
                ? 'border-terracotta-600 text-terracotta-600'
                : 'border-transparent text-warm-600 hover:text-warm-900'
            }`}
          >
            <Eye className="w-5 h-5 mr-2" />
            Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'contacts'
                ? 'border-terracotta-600 text-terracotta-600'
                : 'border-transparent text-warm-600 hover:text-warm-900'
            }`}
          >
            <Mail className="w-5 h-5 mr-2" />
            Contacts ({contacts.length})
          </button>
        </nav>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div>
          <div className="flex justify-end mb-6">
            <button
              onClick={() => {
                setEditingProduct(null)
                setShowProductModal(true)
              }}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Product</span>
            </button>
          </div>

          {products.length === 0 ? (
            <div className="card text-center py-12">
              <Package className="w-16 h-16 text-warm-300 mx-auto mb-4" />
              <p className="text-warm-600 text-lg mb-4">No products yet</p>
              <button
                onClick={() => {
                  setEditingProduct(null)
                  setShowProductModal(true)
                }}
                className="btn-primary"
              >
                Add Your First Product
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => {
                const primaryImage = product.images?.find((img) => img.is_primary) || product.images?.[0]

                return (
                  <div key={product.id} className="card">
                    <div className="aspect-square bg-warm-100 rounded-lg mb-4 overflow-hidden">
                      {primaryImage ? (
                        <img
                          src={primaryImage.image_url}
                          alt={primaryImage.alt_text || product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-warm-400">
                          No image
                        </div>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-warm-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-terracotta-700 font-semibold mb-2">
                      ${Number(product.price).toFixed(2)}
                    </p>
                    <p className="text-warm-600 text-sm mb-4">
                      Stock: {product.stock_quantity}
                    </p>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingProduct(product)
                          setShowProductModal(true)
                        }}
                        className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                      >
                        <Edit className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {!product.is_active && (
                      <p className="text-red-600 text-sm mt-2 font-medium">⚠ Inactive</p>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          {orders.length === 0 ? (
            <div className="card text-center py-12">
              <Eye className="w-16 h-16 text-warm-300 mx-auto mb-4" />
              <p className="text-warm-600 text-lg">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="card">
                  <div 
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between cursor-pointer"
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <p className="font-serif text-xl font-bold text-warm-900">
                          {order.order_number}
                        </p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-warm-600 text-sm mt-1">
                        {new Date(order.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      <p className="text-warm-700 text-sm">{order.email}</p>
                      <p className="text-warm-600 text-sm">
                        Payment: {getPaymentMethodLabel(order.payment_method)}
                      </p>
                    </div>
                    <div className="mt-2 sm:mt-0 flex items-center space-x-4">
                      <select
                        value={order.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                        className="input-field w-auto text-sm"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <p className="text-warm-900 font-bold text-lg">
                        ${Number(order.total_amount).toFixed(2)}
                      </p>
                      {expandedOrder === order.id ? (
                        <ChevronUp className="w-5 h-5 text-warm-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-warm-500" />
                      )}
                    </div>
                  </div>

                  {expandedOrder === order.id && (
                    <div className="border-t border-warm-200 pt-4 mt-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Order Items */}
                        <div>
                          <h4 className="font-semibold text-warm-900 mb-3">Order Items</h4>
                          <div className="space-y-2">
                            {order.items?.map((item) => (
                              <div key={item.id} className="flex justify-between text-sm bg-warm-50 p-2 rounded">
                                <span className="text-warm-700">
                                  {item.product_name} × {item.quantity}
                                </span>
                                <span className="text-warm-900 font-medium">
                                  ${Number(item.subtotal).toFixed(2)}
                                </span>
                              </div>
                            ))}
                            <div className="border-t border-warm-200 pt-2 mt-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-warm-600">Subtotal</span>
                                <span>${Number(order.subtotal).toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-warm-600">Shipping</span>
                                <span>${Number(order.shipping_amount).toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between font-semibold mt-1">
                                <span>Total</span>
                                <span>${Number(order.total_amount).toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Shipping Address */}
                        <div>
                          <h4 className="font-semibold text-warm-900 mb-3">Shipping Address</h4>
                          {order.shipping_address && (
                            <div className="text-sm text-warm-700 bg-warm-50 p-3 rounded">
                              <p className="font-medium">{order.shipping_address.full_name}</p>
                              <p>{order.shipping_address.address_line1}</p>
                              {order.shipping_address.address_line2 && (
                                <p>{order.shipping_address.address_line2}</p>
                              )}
                              <p>
                                {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.postal_code}
                              </p>
                              <p>{order.shipping_address.country}</p>
                              {order.phone && <p className="mt-2">📞 {order.phone}</p>}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Contacts Tab */}
      {activeTab === 'contacts' && (
        <div>
          {contacts.length === 0 ? (
            <div className="card text-center py-12">
              <Mail className="w-16 h-16 text-warm-300 mx-auto mb-4" />
              <p className="text-warm-600 text-lg">No contact messages yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {contacts.map((contact) => (
                <div key={contact.id} className="card">
                  <div 
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between cursor-pointer"
                    onClick={() => setExpandedContact(expandedContact === contact.id ? null : contact.id)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <p className="font-serif text-xl font-bold text-warm-900">
                          {contact.name}
                        </p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          contact.status === 'new' ? 'bg-blue-100 text-blue-800' :
                          contact.status === 'read' ? 'bg-warm-100 text-warm-800' :
                          contact.status === 'replied' ? 'bg-green-100 text-green-800' :
                          'bg-warm-100 text-warm-800'
                        }`}>
                          {contact.status}
                        </span>
                      </div>
                      <p className="text-warm-700 text-sm">{contact.email}</p>
                      {contact.phone && (
                        <p className="text-warm-600 text-sm">📞 {contact.phone}</p>
                      )}
                      <p className="text-warm-900 font-medium mt-1">{contact.subject}</p>
                      <p className="text-warm-600 text-sm mt-1">
                        {new Date(contact.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <div className="mt-2 sm:mt-0 flex items-center space-x-4">
                      <select
                        value={contact.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => handleUpdateContactStatus(contact.id, e.target.value)}
                        className="input-field w-auto text-sm"
                      >
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                        <option value="archived">Archived</option>
                      </select>
                      {expandedContact === contact.id ? (
                        <ChevronUp className="w-5 h-5 text-warm-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-warm-500" />
                      )}
                    </div>
                  </div>

                  {expandedContact === contact.id && (
                    <div className="border-t border-warm-200 pt-4 mt-4">
                      <div className="bg-warm-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-warm-900 mb-2">Message</h4>
                        <p className="text-warm-700 whitespace-pre-wrap leading-relaxed">
                          {contact.message}
                        </p>
                      </div>
                      <div className="mt-4 flex space-x-2">
                        <a
                          href={`mailto:${contact.email}?subject=Re: ${contact.subject}`}
                          className="btn-secondary text-sm"
                        >
                          Reply via Email
                        </a>
                        {contact.phone && (
                          <a
                            href={`tel:${contact.phone}`}
                            className="btn-secondary text-sm"
                          >
                            Call
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Product Modal */}
      {showProductModal && (
        <ProductModal
          product={editingProduct}
          onClose={() => {
            setShowProductModal(false)
            setEditingProduct(null)
          }}
          onSave={() => {
            loadData()
            setShowProductModal(false)
            setEditingProduct(null)
          }}
        />
      )}
    </div>
  )
}

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onSave: () => void
}

function ProductModal({ product, onClose, onSave }: ProductModalProps) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    slug: product?.slug || '',
    description: product?.description || '',
    short_description: product?.short_description || '',
    price: product?.price || 0,
    stock_quantity: product?.stock_quantity || 0,
    is_active: product?.is_active ?? true,
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Get current primary image
  const currentImage = product?.images?.find((img) => img.is_primary) || product?.images?.[0]

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      // Create preview URL
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setError(null)

    try {
      const slug = formData.slug || generateSlug(formData.name)
      const productData = { ...formData, slug }

      let savedProduct: Product

      if (product) {
        // Update existing product
        const { data, error: updateError } = await supabase
          .from('products')
          .update(productData)
          .eq('id', product.id)
          .select()
          .single()

        if (updateError) throw updateError
        savedProduct = data
      } else {
        // Create new product
        const { data, error: createError } = await supabase
          .from('products')
          .insert(productData)
          .select()
          .single()

        if (createError) throw createError
        savedProduct = data
      }

      // Handle image upload
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop()?.toLowerCase()
        const fileName = `${savedProduct.id}-${Date.now()}.${fileExt}`
        const filePath = `products/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, imageFile, {
            cacheControl: '3600',
            upsert: false
          })

        if (uploadError) {
          console.error('Upload error:', uploadError)
          throw new Error('Failed to upload image: ' + uploadError.message)
        }

        const { data: urlData } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath)

        // Mark existing images as non-primary
        await supabase
          .from('product_images')
          .update({ is_primary: false })
          .eq('product_id', savedProduct.id)

        // Add new primary image
        const { error: imageInsertError } = await supabase.from('product_images').insert({
          product_id: savedProduct.id,
          image_url: urlData.publicUrl,
          alt_text: savedProduct.name,
          is_primary: true,
          display_order: 0
        })

        if (imageInsertError) {
          console.error('Image insert error:', imageInsertError)
        }
      }

      onSave()
    } catch (err: unknown) {
      console.error('Error saving product:', err)
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      setError('Failed to save product: ' + errorMessage)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-serif text-2xl font-bold text-warm-900">
              {product ? 'Edit Product' : 'Add Product'}
            </h2>
            <button
              onClick={onClose}
              className="text-warm-600 hover:text-warm-900 p-1"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-warm-900 font-medium mb-2">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-warm-900 font-medium mb-2">Slug (URL-friendly)</label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="input-field"
                placeholder={formData.name ? generateSlug(formData.name) : 'auto-generated from name'}
              />
              <p className="text-warm-500 text-sm mt-1">Leave empty to auto-generate from name</p>
            </div>

            <div>
              <label className="block text-warm-900 font-medium mb-2">Short Description</label>
              <input
                type="text"
                value={formData.short_description}
                onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                className="input-field"
                placeholder="Brief description for product cards"
              />
            </div>

            <div>
              <label className="block text-warm-900 font-medium mb-2">Full Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="input-field"
                rows={4}
                placeholder="Detailed product description"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-warm-900 font-medium mb-2">
                  Price ($) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-warm-900 font-medium mb-2">
                  Stock Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.stock_quantity}
                  onChange={(e) => setFormData({ ...formData, stock_quantity: parseInt(e.target.value) || 0 })}
                  className="input-field"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-warm-900 font-medium mb-2">Product Image</label>
              
              {/* Current/Preview Image */}
              {(imagePreview || currentImage) && (
                <div className="mb-3">
                  <img
                    src={imagePreview || currentImage?.image_url}
                    alt="Product preview"
                    className="w-32 h-32 object-cover rounded-lg border border-warm-200"
                  />
                </div>
              )}
              
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="input-field"
              />
              <p className="text-warm-500 text-sm mt-1">Recommended: Square image, at least 500x500px</p>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                className="w-4 h-4 text-terracotta-600 border-warm-300 rounded focus:ring-terracotta-500"
              />
              <label htmlFor="is_active" className="ml-2 text-warm-700">
                Active (visible in shop)
              </label>
            </div>

            <div className="flex justify-end space-x-4 pt-4 border-t border-warm-200">
              <button type="button" onClick={onClose} className="btn-secondary">
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={isSaving} 
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? 'Saving...' : (product ? 'Update Product' : 'Create Product')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
