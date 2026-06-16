import AuthForm from '@/components/AuthForm'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Sign Up - Resume AI',
}

export default function SignupPage() {
  return <AuthForm mode="signup" />
}