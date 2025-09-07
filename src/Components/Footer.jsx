import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-10 p-4 text-center text-sm text-gray-600 border-t">
      <p>© {new Date().getFullYear()} Propertyfinder. All rights reserved.</p>
    </footer>

  )
}

