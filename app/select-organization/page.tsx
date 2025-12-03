import { OrganizationList } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function SelectOrganizationPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900">
      <div className="w-full max-w-4xl px-8 py-16">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            🏢 Select Your Organization
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            Choose an organization to continue, or create a new one
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            You can always switch organizations later from your dashboard
          </p>
        </div>

        <div className="flex justify-center">
          <OrganizationList
            afterCreateOrganizationUrl="/"
            afterSelectOrganizationUrl="/"
            afterSelectPersonalUrl="/"
            hidePersonal={false}
            skipInvitationScreen={false}
            appearance={{
              elements: {
                rootBox: "w-full max-w-2xl",
                card: "shadow-2xl rounded-2xl bg-white dark:bg-gray-800",
                organizationPreviewMainIdentifier: "text-lg font-bold",
                organizationPreviewSecondaryIdentifier: "text-sm",
              },
            }}
          />
        </div>

        <div className="mt-8 text-center">
          <a
            href="/"
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline"
          >
            Skip for now and continue to dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
