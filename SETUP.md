# Quick Setup Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Supabase Setup

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Wait for database to be ready

2. **Run Database Schema**
   - In Supabase Dashboard, go to SQL Editor
   - Copy and paste the entire contents of `supabase/schema.sql`
   - Click "Run" to execute

3. **Create Storage Bucket**
   - Go to Storage in Supabase Dashboard
   - Click "New bucket"
   - Name: `product-images`
   - Make it **Public**
   - Click "Create bucket"

4. **Get API Credentials**
   - Go to Settings > API
   - Copy:
     - Project URL → `VITE_SUPABASE_URL`
     - anon/public key → `VITE_SUPABASE_ANON_KEY`

## 3. Environment Variables

Create `.env` file in root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 4. Create Admin User

1. Start the dev server: `npm run dev`
2. Sign up with your email at `/signup`
3. In Supabase SQL Editor, run:

```sql
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

4. Refresh the app and you'll see the Admin link in the header

## 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173`

## 6. Add Your First Product

1. Log in as admin
2. Go to `/admin`
3. Click "Add Product"
4. Fill in product details
5. Upload an image
6. Click "Save Product"

## 7. Test the Flow

1. Browse products at `/shop`
2. Add items to cart
3. Go to `/cart`
4. Click "Proceed to Checkout"
5. Fill in shipping info
6. Select payment method:
   - **Cash on Delivery**: Pay when order arrives
   - **Bank Transfer**: Transfer to provided bank details
7. Complete order

## Payment Methods

### Cash on Delivery (COD)
- No upfront payment required
- Pay with cash when order is delivered
- Order status starts as "pending"

### Bank Transfer
- Bank details shown after order placement
- Include order number as reference
- Order processed after payment confirmation

## Common Issues

### "Missing Supabase environment variables"
- Check `.env` file exists
- Restart dev server after creating `.env`

### "Failed to load products"
- Verify schema.sql was run successfully
- Check Supabase project is active

### "Image upload failed"
- Ensure `product-images` bucket exists
- Check bucket is set to Public
- Verify RLS policies allow uploads

### "Cannot access admin panel"
- Verify user role is set to 'admin' in database
- Check you're logged in with the correct email

## Next Steps

- Add real product images
- Customize branding/colors
- Update bank details in Checkout.tsx
- Deploy to Firebase Hosting (see README.md)
