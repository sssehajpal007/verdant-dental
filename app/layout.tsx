import type {Metadata} from 'next'
import {Inter,Plus_Jakarta_Sans,Playfair_Display} from 'next/font/google'
import './globals.css'
import 'lenis/dist/lenis.css'
import {SiteShell} from '@/components/site-shell'
const inter=Inter({subsets:['latin'],variable:'--font-inter'})
const jakarta=Plus_Jakarta_Sans({subsets:['latin'],variable:'--font-jakarta'})
const playfair=Playfair_Display({subsets:['latin'],variable:'--font-playfair'})
export const metadata:Metadata={title:'Verdant Dental | Care that makes you smile',description:'Thoughtful, modern dentistry in Banjara Hills, Hyderabad.'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${inter.variable} ${jakarta.variable} ${playfair.variable}`}><SiteShell>{children}</SiteShell></body></html>}
