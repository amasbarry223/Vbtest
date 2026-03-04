import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/contexts/AuthContext'
import { BlasiraStoreProvider } from '@/contexts/BlasiraStoreContext'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Blasira - Covoiturage communautaire au Mali',
  description:
    'Plateforme de covoiturage simple, securisee et economique pour la mobilite des etudiants au Mali. Trouvez ou proposez un trajet en voiture ou moto.',
  keywords: ['covoiturage', 'Mali', 'etudiants', 'transport', 'Bamako', 'mobilite'],
}

export const viewport: Viewport = {
  themeColor: '#2f9e6e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <AuthProvider>
        <BlasiraStoreProvider>
        {/* suppressHydrationWarning: évite les erreurs d'hydratation quand une extension (ex. BIS, gestionnaire de mots de passe) injecte des attributs comme bis_skin_checked dans le DOM. Tester en navigation privée sans extensions si l'avertissement persiste. ChunkLoadError HMR : redémarrer le serveur dev (npm run dev) ou faire un hard refresh (Ctrl+Shift+R). */}
        {children}
        <Toaster richColors position="top-center" />
        <Analytics />
        </BlasiraStoreProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
