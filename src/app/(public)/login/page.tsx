import { AuthForm } from '@/components/auth/AuthForm'

export default function LoginPage() {
    return (
        <div className="flex-1 flex items-center justify-center p-4 py-20">
            <AuthForm type="login" />
        </div>
    )
}
