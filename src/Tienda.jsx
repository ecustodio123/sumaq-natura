import React from 'react'
import { createClient } from '@supabase/supabase-js'
import { CommerceStore } from '@ecustodio123/kafka-commerce'
import '@ecustodio123/kafka-commerce/styles.css'
import './tienda.css'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()
const storeId = import.meta.env.VITE_STORE_ID?.trim()
const storeName = import.meta.env.VITE_STORE_NAME?.trim() || 'Sumaq Natura'
const phone = import.meta.env.VITE_WHATSAPP_PHONE?.trim()

function isPublicKey(value) {
  if (/^sb_publishable_[\w-]+$/.test(value)) return true
  try {
    const payload = value.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(payload)).role === 'anon'
  } catch {
    return false
  }
}

function connectStore() {
  if (!storeId || !isPublicKey(key)) return null
  try {
    if (new URL(url).protocol !== 'https:') return null
    return createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
  } catch {
    return null
  }
}

const supabase = connectStore()
const checkout = /^[1-9]\d{7,14}$/.test(phone) ? { type: 'whatsapp', phone } : undefined
const theme = {
  primary: '#244b35',
  primaryText: '#fff',
  background: '#f7f5ec',
  surface: '#fff',
  text: '#26352a',
  mutedText: '#4e5c4f',
  border: '#dcded0',
  radius: '6px',
  fontFamily: '"DM Sans", Arial, sans-serif',
}

export default function Tienda() {
  React.useEffect(() => {
    document.title = `Tienda | ${storeName}`
  }, [])

  return !supabase ? (
    <section className="wrap section intro">
      <h1>Tienda temporalmente no disponible</h1>
      <a className="button button-green" href="/#contacto">Contáctanos</a>
    </section>
  ) : (
    <CommerceStore
      supabase={supabase}
      storeId={storeId}
      storeName={storeName}
      navigationMode="embedded"
      layout="sections"
      checkout={checkout}
      features={{ search: true, filters: true, cart: true }}
      theme={theme}
    />
  )
}
