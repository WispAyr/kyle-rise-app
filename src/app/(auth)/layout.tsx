export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-dark px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
        {children}
      </div>
    </div>
  )
}
