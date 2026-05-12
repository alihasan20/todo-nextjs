import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

export default function Home() {
  const cookieStore = cookies()
  const token = cookieStore.get('jwt')

  if (token) {
    redirect('/dashboard')
  } else {
    redirect('/signin')
  }
}
