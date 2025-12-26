import { Heart, Users, Shield, Package } from 'lucide-react'

export default function About() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-96 bg-gradient-to-b from-terracotta-100 to-cream-50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1920&h=600&fit=crop')] opacity-20"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-warm-900 mb-4">
            About First Forty Care
          </h1>
          <p className="text-xl text-warm-700 max-w-2xl mx-auto">
            Rooted in tradition. Guided by care.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-warm-900 mb-8 text-center">
            Our Story
          </h2>
          <div className="prose prose-lg max-w-none text-warm-700 leading-relaxed space-y-6">
            <p className="text-lg">
              First Forty Care was born from a simple yet profound realization: in the beautiful 
              chaos of welcoming a new baby, mothers often get lost in the celebration. While 
              everyone focuses on the baby, we remember that you—the mother—are going through 
              one of the most transformative experiences of your life.
            </p>
            <p className="text-lg">
              The first forty days after childbirth, known in many cultures as the "lying-in" 
              period, are sacred. This is a time when your body is healing, your hormones are 
              recalibrating, and your entire world has shifted. It's a time when you need 
              support, comfort, and care—not just for your baby, but for yourself.
            </p>
            <p className="text-lg">
              We believe every mother deserves to be honored during this precious time. Our 
              carefully curated care packages are designed to support your recovery, provide 
              comfort, and remind you that you matter—not just as a caregiver, but as a person 
              deserving of rest, nourishment, and care.
            </p>
          </div>
        </div>
      </section>

      {/* The First Forty Days Philosophy */}
      <section className="py-20 px-4 bg-warm-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-warm-900 mb-8 text-center">
            The First Forty Days Philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="bg-terracotta-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-terracotta-700" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-warm-900 mb-3">
                Rest & Recovery
              </h3>
              <p className="text-warm-700">
                Your body has done something extraordinary. The first forty days are for 
                healing, resting, and allowing your body to recover at its own pace.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="bg-terracotta-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-terracotta-700" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-warm-900 mb-3">
                Community Support
              </h3>
              <p className="text-warm-700">
                In many cultures, new mothers are surrounded by family and community who 
                take care of daily tasks, allowing the mother to focus on bonding and recovery.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="bg-terracotta-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Package className="w-8 h-8 text-terracotta-700" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-warm-900 mb-3">
                Nourishment
              </h3>
              <p className="text-warm-700">
                Proper nutrition is essential for recovery and breastfeeding. Warm, 
                healing foods and supportive teas can make a significant difference.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="bg-terracotta-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-terracotta-700" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-warm-900 mb-3">
                Protection
              </h3>
              <p className="text-warm-700">
                This time is about protecting the mother from stress, overexertion, and 
                the pressures of "bouncing back." You deserve this sacred space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-warm-900 mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-warm-700 leading-relaxed max-w-3xl mx-auto">
            To honor and support new mothers during the first forty days after childbirth 
            by providing thoughtfully curated care packages that nurture both body and soul. 
            We believe that when mothers are cared for, they can better care for their babies, 
            and that this sacred time deserves to be honored, not rushed.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-terracotta-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-warm-900 mb-6">
            Join Us in Honoring Mothers
          </h2>
          <p className="text-xl text-warm-700 mb-8">
            Whether you're a new mother, a friend, or a family member looking to support 
            someone special, we're here to help you honor this precious time.
          </p>
          <a href="/shop" className="btn-primary inline-block">
            Explore Our Care Packages
          </a>
        </div>
      </section>
    </div>
  )
}

