import React from 'react'
import { motion } from 'framer-motion'
import { Music2, Mic2, PartyPopper, Calendar, Phone, Mail, MapPin, Instagram, Star, Play, Volume2, CheckCircle2, Download, MessageSquare } from 'lucide-react'
import XIcon from './icons/XIcon.jsx'

const GOOGLE_CAL_URL = 'https://calendar.google.com/calendar/embed?src=fa3cbc55de9d5a87e95d168708033d4c44a6bdd99e0d6158816adf34e68288b3%40group.calendar.google.com&ctz=America%2FLos_Angeles';

export default function App() {
        const mailto = `mailto:davebthedj@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
      window.location.href = mailto;
    }}>Send Inquiry</button>
                <p className="sm:col-span-2 text-xs text-white/60">Click “Send Inquiry” to open your email app with your message pre‑filled to davebthedj@gmail.com.</p>
              
  <div className="sm:col-span-2 mt-4">
    <a href="https://cash.app/$davebeditor76" target="_blank" rel="noopener noreferrer"
       className="w-full block text-center px-5 py-3 rounded font-semibold text-white bg-gradient-to-r from-green-500 via-green-400 to-green-500 hover:from-green-400 hover:via-green-300 hover:to-green-400 neon-glow-sm transition-all duration-200 underline-offset-4">
      <svg className="inline h-5 w-5 mr-2" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#00C244"/>
        <path d="M12.9 6.5c-1.9 0-3.5 1.1-4.1 2.8-.2.5.1 1.1.7 1.3.5.2 1.1-.1 1.3-.7.3-.9 1.1-1.5 2.1-1.5 1 0 1.8.6 1.8 1.4 0 .7-.5 1.1-1.8 1.4l-.8.2c-2 .5-3.1 1.5-3.1 3.1 0 1.6 1.3 2.8 3.1 3.1v.6c0 .6.4 1 .9 1s.9-.4.9-1v-.5c1.4-.2 2.5-1 3-2.2.2-.5-.1-1.1-.6-1.3-.5-.2-1.1.1-1.3.6-.3.7-.9 1.1-1.7 1.1-1 0-1.7-.6-1.7-1.3 0-.6.4-1 .8-1.2.4-.2 1.1-.4 2-.6 1.9-.5 3-1.5 3-3.2 0-1.9-1.7-3.4-3.9-3.4z" fill="white"/>
      </svg>
      Pay with CashApp
    </a>
    <p className="text-xs text-white/60 mt-2 text-center">Secure payment via CashApp</p>
  </div>
</form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t py-10">
        <div className="py-6 flex justify-center">
          <div className="equalizer footer-eq"><span></span><span></span><span></span><span></span><span></span></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-16 text-white/70">

            <div className="flex items-center gap-16">
              <a href="https://x.com/DaveBTheDJ" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 flex items-center gap-4 transition-all duration-200 underline-offset-4 transition-all duration-200 underline-offset-4"><XIcon className="h-5 w-5 text-cyan-300"/> X @DaveBTheDJ</a>
              <a href="https://instagram.com/DaveBTheDJ" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 flex items-center gap-4 transition-all duration-200 underline-offset-4 transition-all duration-200 underline-offset-4"><Instagram className="h-5 w-5 text-cyan-300"/> Instagram</a>
              <a href="https://cash.app/$davebeditor76" target="_blank" rel="noopener noreferrer" className="hover:underline transition-all duration-300 bg-gradient-to-r from-green-500 via-green-400 to-green-500 hover:from-green-400 hover:via-green-300 hover:to-green-400 text-white font-semibold px-3 py-1 rounded transition-all duration-200 underline-offset-4">
                <svg className="inline h-5 w-5 mr-2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="6" fill="#00C244"/>
                  <path d="M12.9 6.5c-1.9 0-3.5 1.1-4.1 2.8-.2.5.1 1.1.7 1.3.5.2 1.1-.1 1.3-.7.3-.9 1.1-1.5 2.1-1.5 1 0 1.8.6 1.8 1.4 0 .7-.5 1.1-1.8 1.4l-.8.2c-2 .5-3.1 1.5-3.1 3.1 0 1.6 1.3 2.8 3.1 3.1v.6c0 .6.4 1 .9 1s.9-.4.9-1v-.5c1.4-.2 2.5-1 3-2.2.2-.5-.1-1.1-.6-1.3-.5-.2-1.1.1-1.3.6-.3.7-.9 1.1-1.7 1.1-1 0-1.7-.6-1.7-1.3 0-.6.4-1 .8-1.2.4-.2 1.1-.4 2-.6 1.9-.5 3-1.5 3-3.2 0-1.9-1.7-3.4-3.9-3.4z" fill="white"/>
                </svg>
                CashApp
              </a>
            </div>
            <p>© {new Date().getFullYear()} DJ DAVE B. All rights reserved.</p>
            <div className="flex items-center gap-8">
              <a href="#" className="hover:text-cyan-300 transition-all duration-200 underline-offset-4">Privacy</a>
              <a href="#" className="hover:text-cyan-300 transition-all duration-200 underline-offset-4">Terms</a>
              <a href="#home" onClick={(e)=>{e.preventDefault(); scrollTo('home');}} className="hover:text-cyan-300 transition-all duration-200 underline-offset-4">Back to top</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
