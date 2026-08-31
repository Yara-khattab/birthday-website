import React, { createContext, useContext, useState } from 'react'

// ترتيب الشاشات زي ما هتظهر للمستخدمة
export const SCREEN_ORDER = [
  'opening',
  'envelope',
  'letter',
  'timeline',
  'capsule',
  'quiz1',
  'quiz2',
  'quiz3',
  'quiz4',
  'quiz5',
  'quiz6',
  'quiz7',
  'gallery',
  'wheel',
  'flipbook',
  'lovequiz',
  'certificate',
  'final'
]

const SiteContext = createContext(null)

export function SiteProvider({ children }) {
  const [screen, setScreen] = useState('opening')
  const [modal, setModal] = useState(null) // { icon, text, wrong, btnLabel, onClose }

  function goTo(id) {
    setScreen(id)
    window.scrollTo(0, 0)
  }

  function openModal({ icon = '💗', text = '', wrong = false, btnLabel = 'تمام', onClose = null, content = null, wide = false }) {
    setModal({ icon, text, wrong, btnLabel, onClose, content, wide })
  }

  function closeModal() {
    const cb = modal && modal.onClose
    setModal(null)
    if (cb) cb()
  }

  const value = { screen, goTo, modal, openModal, closeModal }
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used inside SiteProvider')
  return ctx
}
