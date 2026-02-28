import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🌸</div>
          <h1 className="text-3xl font-bold text-gray-900">HindiBloom</h1>
          <p className="text-gray-600 mt-2">Welcome back to your Hindi journey</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
