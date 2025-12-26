import { Link } from 'react-router-dom'
import { Heart, Package, Shield, Users } from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* Hero Banner Section */}
      <section className="relative h-[600px] bg-gradient-to-b from-terracotta-100 to-cream-50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1920&h=800&fit=crop"
            alt="Mother and baby"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-terracotta-900/20 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-warm-900 mb-6 leading-tight drop-shadow-lg">
            Honoring Mothers, Not Just Celebrating Babies
          </h1>
          <p className="text-xl text-warm-800 mb-8 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
            The first forty days after childbirth are sacred. We're here to support you 
            with care packages that honor this precious time.
          </p>
          <Link to="/shop" className="btn-primary inline-block shadow-lg">
            Explore Our Care Packages
          </Link>
        </div>
      </section>

      {/* The First Forty Days */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-warm-900 mb-8 text-center">
            The First Forty Days
          </h2>
          <div className="prose prose-lg max-w-none text-warm-700 leading-relaxed">
            <p className="text-lg mb-6">
              In many cultures around the world, the first forty days after childbirth 
              are recognized as a sacred period of rest, recovery, and bonding. This 
              tradition honors the profound transformation a mother undergoes—physically, 
              emotionally, and spiritually.
            </p>
            <p className="text-lg mb-6">
              At First Forty Care, we believe every mother deserves to be nurtured during 
              this time. Our carefully curated care packages are designed to support your 
              recovery, provide comfort, and remind you that you matter—not just as a 
              caregiver, but as a person deserving of care and rest.
            </p>
            <p className="text-lg">
              Rooted in tradition. Guided by care.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-warm-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-warm-900 mb-12 text-center">
            What Makes Us Different
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-terracotta-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-terracotta-700" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-warm-900 mb-2">
                Mother-Centered
              </h3>
              <p className="text-warm-700 text-sm">
                Every package is designed with the mother's wellbeing in mind
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-terracotta-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-terracotta-700" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-warm-900 mb-2">
                Thoughtfully Curated
              </h3>
              <p className="text-warm-700 text-sm">
                Premium products selected for comfort, healing, and self-care
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-terracotta-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-terracotta-700" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-warm-900 mb-2">
                Safe & Natural
              </h3>
              <p className="text-warm-700 text-sm">
                All products are carefully vetted for safety and quality
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-terracotta-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-terracotta-700" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-warm-900 mb-2">
                Community Support
              </h3>
              <p className="text-warm-700 text-sm">
                Join a community that understands and honors this journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-terracotta-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-warm-900 mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl text-warm-700 mb-8">
            Browse our collection of care packages designed to support you during 
            these precious first forty days.
          </p>
          <Link to="/shop" className="btn-primary inline-block">
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  )
}

