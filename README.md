# First Forty Care - E-Commerce Website

A production-ready, full-stack e-commerce website for First Forty Care, a brand focused on supporting new mothers during the first 40 days after childbirth.

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS (warm, neutral palette)
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Hosting**: Firebase Hosting
- **State Management**: Zustand
- **Payments**: Cash on Delivery & Bank Transfer
- **Forms**: React Hook Form + Zod validation
- **Routing**: React Router v6

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account and project
- Firebase account (for hosting)

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema from `supabase/schema.sql`
3. Go to Storage and create a new bucket called `product-images` with public access
4. Get your Supabase URL and anon key from Settings > API

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Create Admin User

After running the schema, you can create an admin user by:

1. Sign up through the website
2. In Supabase SQL Editor, run:
```sql
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'your-admin-email@example.com';
```

### 5. Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

## 🚢 Deployment to Firebase Hosting

### 1. Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Login to Firebase

```bash
firebase login
```

### 3. Initialize Firebase (if not already done)

```bash
firebase init hosting
```

Select your Firebase project and use `dist` as the public directory.

### 4. Update `.firebaserc`

Update the project ID in `.firebaserc` with your actual Firebase project ID.

### 5. Deploy

```bash
npm run build
firebase deploy --only hosting
```

Your site will be live at `https://your-project-id.web.app`

## 📁 Project Structure

```
first-forty-care/
├── src/
│   ├── components/      # Reusable React components
│   ├── pages/           # Page components
│   ├── store/           # Zustand state management
│   ├── lib/             # Utility functions (Supabase)
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main app component with routing
│   └── main.tsx         # Entry point
├── supabase/
│   └── schema.sql       # Database schema and RLS policies
├── public/              # Static assets
├── firebase.json        # Firebase hosting configuration
└── package.json         # Dependencies and scripts
```

## 💳 Payment Methods

### Cash on Delivery (COD)
- Customer pays when order is delivered
- No upfront payment required
- Order status: pending → processing → shipped → delivered

### Bank Transfer
- Customer transfers payment to bank account
- Bank details displayed after checkout
- Order processed after payment confirmation
- To update bank details, edit `src/pages/Checkout.tsx` and `src/pages/OrderConfirmation.tsx`

## 🎨 Design System

The design uses a warm, calming color palette:

- **Warm tones**: Beige, cream, terracotta
- **Typography**: Serif headings (Georgia), sans-serif body text
- **Spacing**: Generous whitespace for a calming feel
- **UI Components**: Soft shadows, rounded corners, gentle transitions

## 🔐 Authentication

- Email/password authentication via Supabase Auth
- Guest checkout supported
- User profiles stored in `user_profiles` table
- Admin role-based access control

## 🛒 E-Commerce Features

- Product listing and detail pages
- Shopping cart with localStorage persistence (guest) and Supabase sync (logged-in users)
- Checkout flow with COD and Bank Transfer options
- Order management (admin panel)
- Address management for logged-in users

## 👨‍💼 Admin Panel

Accessible at `/admin` (admin users only):

- **Products**: Create, edit, delete products
- **Orders**: View and update order status
- **Image Upload**: Upload product images to Supabase Storage
- **Order Details**: Expandable order cards with full details

## 🗄️ Database Schema

Key tables:

- `products` - Product information
- `product_images` - Product image URLs
- `orders` - Order records with payment_method field
- `order_items` - Individual items in orders
- `carts` - Shopping carts (for logged-in users)
- `cart_items` - Items in carts
- `addresses` - Saved shipping addresses
- `user_profiles` - Extended user information

All tables have Row Level Security (RLS) policies enabled for data protection.

## 🔒 Security Notes

1. **RLS Policies**: All database tables have RLS enabled with appropriate policies
2. **Environment Variables**: Never commit `.env` file to version control
3. **Admin Access**: Only users with `role = 'admin'` can access admin panel

## 📝 Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key | Yes |

## 🐛 Troubleshooting

### Build Errors

- Ensure all environment variables are set
- Check that Supabase schema has been applied
- Verify Node.js version is 18+

### Authentication Issues

- Check Supabase project settings
- Verify email confirmation is disabled for development (in Supabase Auth settings)
- Check browser console for detailed error messages

### Image Upload Issues

- Ensure `product-images` bucket exists in Supabase Storage
- Verify bucket has public access enabled
- Check RLS policies on storage bucket

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Firebase Hosting Documentation](https://firebase.google.com/docs/hosting)
- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🎯 Next Steps for Production

1. **Email Service**: Integrate email service for order confirmations
2. **Analytics**: Add analytics tracking (Google Analytics, etc.)
3. **SEO**: Enhance meta tags, add sitemap, implement structured data
4. **Performance**: Add image optimization, lazy loading, code splitting
5. **Testing**: Add unit and integration tests
6. **Error Monitoring**: Set up error tracking (Sentry, etc.)
7. **CI/CD**: Set up automated deployment pipeline
8. **Bank Details**: Update bank account information for production

## 📄 License

This project is proprietary and confidential.

## 💝 Support

For questions or issues, please contact the development team.

---

**Built with care for new mothers** ❤️
