import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { CartItem, Product } from '../types'
import { supabase } from '../lib/supabase'

interface CartStore {
  items: Array<CartItem & { product?: Product }>
  isLoading: boolean
  loadCart: (userId?: string) => Promise<void>
  addItem: (product: Product, quantity?: number, userId?: string) => Promise<void>
  removeItem: (productId: string, userId?: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number, userId?: string) => Promise<void>
  clearCart: (userId?: string) => Promise<void>
  getTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      loadCart: async (userId?: string) => {
        set({ isLoading: true })
        try {
          if (userId) {
            // Load from Supabase
            const { data: cartData, error: cartError } = await supabase
              .from('carts')
              .select('id')
              .eq('user_id', userId)
              .single()

            if (cartError && cartError.code !== 'PGRST116') {
              throw cartError
            }

            let cartId = cartData?.id

            if (!cartId) {
              // Create cart if it doesn't exist
              const { data: newCart, error: createError } = await supabase
                .from('carts')
                .insert({ user_id: userId })
                .select()
                .single()

              if (createError) throw createError
              cartId = newCart.id
            }

            const { data: items, error: itemsError } = await supabase
              .from('cart_items')
              .select(`
                *,
                product:products(*)
              `)
              .eq('cart_id', cartId)

            if (itemsError) throw itemsError

            set({
              items: items?.map((item: any) => ({
                ...item,
                product: item.product,
              })) || [],
              isLoading: false,
            })
          } else {
            // Load from localStorage (handled by persist middleware)
            const stored = localStorage.getItem('cart-storage')
            if (stored) {
              const parsed = JSON.parse(stored)
              set({ items: parsed.state?.items || [], isLoading: false })
            } else {
              set({ isLoading: false })
            }
          }
        } catch (error) {
          console.error('Error loading cart:', error)
          set({ isLoading: false })
        }
      },

      addItem: async (product: Product, quantity = 1, userId?: string) => {
        const currentItems = get().items
        const existingItem = currentItems.find((item) => item.product_id === product.id)

        if (existingItem) {
          await get().updateQuantity(product.id, existingItem.quantity + quantity, userId)
          return
        }

        if (userId) {
          // Add to Supabase
          try {
            const { data: cartData, error: cartError } = await supabase
              .from('carts')
              .select('id')
              .eq('user_id', userId)
              .single()

            if (cartError && cartError.code !== 'PGRST116') {
              throw cartError
            }

            let cartId = cartData?.id

            if (!cartId) {
              const { data: newCart, error: createError } = await supabase
                .from('carts')
                .insert({ user_id: userId })
                .select()
                .single()

              if (createError) throw createError
              cartId = newCart.id
            }

            const { data: newItem, error: insertError } = await supabase
              .from('cart_items')
              .insert({
                cart_id: cartId,
                product_id: product.id,
                quantity,
              })
              .select(`
                *,
                product:products(*)
              `)
              .single()

            if (insertError) throw insertError

            set({
              items: [
                ...currentItems,
                {
                  ...newItem,
                  product: newItem.product,
                },
              ],
            })
          } catch (error) {
            console.error('Error adding item to cart:', error)
          }
        } else {
          // Add to local state (will be persisted)
          const newItem: CartItem & { product?: Product } = {
            id: `local-${Date.now()}`,
            cart_id: 'local',
            product_id: product.id,
            quantity,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            product,
          }

          set({ items: [...currentItems, newItem] })
        }
      },

      removeItem: async (productId: string, userId?: string) => {
        const currentItems = get().items
        const itemToRemove = currentItems.find((item) => item.product_id === productId)

        if (!itemToRemove) return

        if (userId && !itemToRemove.id.startsWith('local-')) {
          // Remove from Supabase
          try {
            const { error } = await supabase
              .from('cart_items')
              .delete()
              .eq('id', itemToRemove.id)

            if (error) throw error
          } catch (error) {
            console.error('Error removing item from cart:', error)
          }
        }

        set({
          items: currentItems.filter((item) => item.product_id !== productId),
        })
      },

      updateQuantity: async (productId: string, quantity: number, userId?: string) => {
        if (quantity <= 0) {
          await get().removeItem(productId, userId)
          return
        }

        const currentItems = get().items
        const itemIndex = currentItems.findIndex((item) => item.product_id === productId)

        if (itemIndex === -1) return

        const updatedItems = [...currentItems]
        const itemToUpdate = updatedItems[itemIndex]

        if (userId && !itemToUpdate.id.startsWith('local-')) {
          // Update in Supabase
          try {
            const { error } = await supabase
              .from('cart_items')
              .update({ quantity })
              .eq('id', itemToUpdate.id)

            if (error) throw error
          } catch (error) {
            console.error('Error updating cart item:', error)
          }
        }

        updatedItems[itemIndex] = { ...itemToUpdate, quantity }
        set({ items: updatedItems })
      },

      clearCart: async (userId?: string) => {
        if (userId) {
          // Clear from Supabase
          try {
            const { data: cartData } = await supabase
              .from('carts')
              .select('id')
              .eq('user_id', userId)
              .single()

            if (cartData) {
              const { error } = await supabase
                .from('cart_items')
                .delete()
                .eq('cart_id', cartData.id)

              if (error) throw error
            }
          } catch (error) {
            console.error('Error clearing cart:', error)
          }
        }

        set({ items: [] })
      },

      getTotal: () => {
        return get().items.reduce((total, item) => {
          const price = item.product?.price || 0
          return total + price * item.quantity
        }, 0)
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0)
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
)

