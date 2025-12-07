'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

const footerLinks = {
  industries: [
    { name: 'Environmental', href: '/industries/environmental' },
    { name: 'Construction', href: '/industries/construction' },
    { name: 'Asset Inspection', href: '/industries/asset-inspection' },
    { name: 'Mining', href: '/industries/mining' },
    { name: 'Special Projects', href: '/industries/special-projects' },
  ],
  company: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Blog', href: '/blog' },
    { name: 'Sitemap', href: '/sitemap' },
  ],
}

const socialLinks = [
  { name: 'Twitter', icon: '𝕏', href: '#' },
  { name: 'LinkedIn', icon: 'in', href: '#' },
  { name: 'Facebook', icon: 'f', href: '#' },
  { name: 'Instagram', icon: '📷', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/assets/logo-footer.svg"
                alt="Shamal Technologies"
                width={150}
                height={60}
                className="mb-6"
              />
              <div className="mb-6">
                <h4 className="text-white font-semibold text-lg mb-3">Our Address</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Room 2-360<br />
                  Innovation Center 3<br />
                  KAUST,<br />
                  Thuwal 23955
                </p>
              </div>
              <div className="mb-6">
                <h4 className="text-white font-semibold text-lg mb-3">Our Contact</h4>
                <p className="text-gray-400 text-sm">
                  <a href="mailto:hello@shamal.sa" className="hover:text-primary-400 transition-colors">
                    hello@shamal.sa
                  </a>
                  <br />
                  <a href="tel:+966530301370" className="hover:text-primary-400 transition-colors">
                    +966 530301370
                  </a>
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg mb-3">Follow us</h4>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-300"
                      aria-label={social.name}
                    >
                      <span className="text-white font-semibold">
                        {social.icon}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Industries Links */}
          <div>
            <motion.h4
              className="text-white font-semibold text-lg mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Our Industries
            </motion.h4>
            <ul className="space-y-3">
              {footerLinks.industries.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <motion.h4
              className="text-white font-semibold text-lg mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Company
            </motion.h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              className="text-gray-400 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Copyright © Collatree Arabia {new Date().getFullYear()}, All Right Reserved.
            </motion.p>
            <div className="flex gap-6 items-center">
              <span className="text-gray-400 text-sm">DUNS Registration</span>
              <span className="text-gray-400 text-sm">Shamal QR Code</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

