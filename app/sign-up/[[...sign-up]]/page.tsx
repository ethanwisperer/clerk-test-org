import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900">
      <div className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Create Account
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Sign up to get started
          </p>
        </div>
        <div className="flex justify-center">
          <SignUp 
            afterSignUpUrl="/select-organization"
            appearance={{
              elements: {
                rootBox: "mx-auto",
                card: "shadow-2xl rounded-2xl",
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
