import { LoginForm } from "@/components/auth/login-form"
import { ThemeToggle } from "@/components/theme-toggle"

export default function AuthPage() {
  return (
    <div className="min-h-screen hero-bg flex items-center justify-center p-4">
      <div className="absolute inset-0 hero-bg"></div>

      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8 fade-in">
          <h1 className="text-4xl font-light text-white mb-4 elegant-heading">VIP Membership</h1>
          <p className="text-white/80 text-lg premium-text">{"Exclusive access to premium experiences"}</p>
        </div>

        <div className="slide-up">
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
