import { useState } from 'react'
import { X } from 'lucide-react'

export default function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-terracotta-600 text-white py-2 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <p className="text-sm md:text-base text-center">
          <span className="font-semibold">✨ New:</span> Free shipping on orders over $100! 
          <span className="hidden sm:inline"> Use code <span className="font-bold">CARE40</span> at checkout.</span>
        </p>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 text-white hover:text-warm-200 transition-colors p-1"
          aria-label="Close announcement"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

