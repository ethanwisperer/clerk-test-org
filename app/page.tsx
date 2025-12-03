import { UserButton, OrganizationSwitcher } from "@clerk/nextjs";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId, orgId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  // Fetch user's organizations
  const client = await clerkClient();
  const organizationMemberships = await client.users.getOrganizationMembershipList({
    userId: userId,
  });

  // Get current organization details if one is selected
  let currentOrg = null;
  if (orgId) {
    currentOrg = organizationMemberships.data.find(
      (membership) => membership.organization.id === orgId
    );
  }


  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100 dark:from-gray-900 dark:via-purple-900 dark:to-fuchsia-900">
      <main className="w-full max-w-6xl px-8 py-16">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-12">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Welcome to Your Dashboard
            </h1>
            <div className="flex items-center gap-4">
              <div className="scale-110">
                <OrganizationSwitcher 
                  appearance={{
                    elements: {
                      rootBox: "flex items-center",
                    }
                  }}
                />
              </div>
              <div className="scale-150">
                <UserButton 
                  appearance={{
                    elements: {
                      avatarBox: "w-12 h-12"
                    }
                  }}
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-2xl p-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                🎉 You're signed in!
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-lg">
                Your authentication is powered by Clerk. Click on your profile picture in the top right to manage your account or sign out.
              </p>
            </div>

            {/* Current Organization Section */}
            {currentOrg ? (
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 rounded-2xl p-8 border-2 border-emerald-300 dark:border-emerald-700">
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    ✨ Current Organization
                  </h2>
                  <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    ACTIVE
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  {currentOrg.organization.imageUrl && (
                    <img
                      src={currentOrg.organization.imageUrl}
                      alt={currentOrg.organization.name}
                      className="w-20 h-20 rounded-xl shadow-lg"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {currentOrg.organization.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Slug: <span className="font-semibold text-gray-900 dark:text-white">{currentOrg.organization.slug}</span>
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        Your Role: <span className="font-semibold text-emerald-600 dark:text-emerald-400 capitalize">{currentOrg.role}</span>
                      </span>
                      {currentOrg.organization.membersCount !== undefined && (
                        <span className="text-gray-600 dark:text-gray-400">
                          Members: <span className="font-semibold text-blue-600 dark:text-blue-400">{currentOrg.organization.membersCount}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                  💡 Use the organization switcher above to change your active organization
                </p>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 rounded-2xl p-8 border-2 border-amber-300 dark:border-amber-700">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  ⚠️ No Active Organization
                </h2>
                <p className="text-gray-700 dark:text-gray-300 text-lg">
                  You're currently in personal mode. Use the organization switcher above to select an organization or create a new one.
                </p>
              </div>
            )}

            {/* Organizations Section */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-700">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                🏢 Your Organizations
                <span className="text-sm font-normal bg-blue-500 text-white px-3 py-1 rounded-full">
                  {organizationMemberships.data.length}
                </span>
              </h2>
              
              {organizationMemberships.data.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
                    You're not part of any organizations yet.
                  </p>
                  <p className="text-gray-500 dark:text-gray-500">
                    Use the organization switcher above to create or join an organization.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {organizationMemberships.data.map((membership) => {
                    const isActive = membership.organization.id === orgId;
                    return (
                      <div
                        key={membership.id}
                        className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border-2 ${
                          isActive 
                            ? 'border-emerald-400 dark:border-emerald-500 ring-2 ring-emerald-200 dark:ring-emerald-800' 
                            : 'border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                {membership.organization.name}
                              </h3>
                              {isActive && (
                                <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                  ACTIVE
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                              {membership.organization.slug}
                            </p>
                          </div>
                          {membership.organization.imageUrl && (
                            <img
                              src={membership.organization.imageUrl}
                              alt={membership.organization.name}
                              className="w-12 h-12 rounded-lg"
                            />
                          )}
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Role:</span>
                            <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 capitalize">
                              {membership.role}
                            </span>
                          </div>
                          
                          {membership.organization.membersCount !== undefined && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600 dark:text-gray-400">Members:</span>
                              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                                {membership.organization.membersCount}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  🔒 Protected Route
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  This page is protected by Clerk middleware. Only authenticated users can access it.
                </p>
              </div>

              <div className="bg-green-50 dark:bg-green-900/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  ✨ User Management
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Clerk handles all user management, including profile updates, password changes, and more.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl p-8 border-2 border-indigo-200 dark:border-indigo-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                📚 Next Steps
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Create or join organizations using the switcher above</li>
                <li>• Invite team members to your organizations</li>
                <li>• Add social login providers (Google, GitHub, etc.)</li>
                <li>• Configure user roles and permissions</li>
                <li>• Set up webhooks for user events</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
