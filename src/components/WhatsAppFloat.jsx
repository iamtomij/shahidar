import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { site } from '../data/content'

export default function WhatsAppFloat() {
  return (
    <motion.a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      whileHover={{ scale: 1.1, rotate: -6 }} whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg sm:bottom-6 sm:right-6">
      <FaWhatsapp size={30} aria-hidden />
    </motion.a>
  )
}
