import './globals.css'
import { AuthProvider } from '@/components/AuthContext'

export const metadata = {
  title: 'TaskFlow — Your Personal Todo',
  description: 'A clean, secure task management app',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
