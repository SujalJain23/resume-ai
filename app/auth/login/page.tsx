import AuthForm from '@/components/AuthForm'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Sign In - Resume AI',
}

export default function LoginPage() {
  return <AuthForm mode="login" />
}