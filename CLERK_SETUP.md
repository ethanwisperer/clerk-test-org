# Clerk Authentication Setup

This project uses Clerk for authentication with organization support.

## Sign-Up Flow

When a new user signs up, they will go through the following flow:

1. **Sign Up** (`/sign-up`) - User creates their account
2. **Organization Selection** (`/select-organization`) - User is presented with
   options to:
   - Create a new organization
   - Join an existing organization (if invited)
   - Skip and continue in personal mode
3. **Dashboard** (`/`) - User lands on the main dashboard

## Features

### Organization Selection Page

- Beautiful UI with Clerk's `OrganizationList` component
- Users can create new organizations
- Users can accept pending invitations
- Users can skip and continue without an organization
- Redirects to dashboard after selection

### Dashboard

- Shows current active organization (if any)
- Lists all organizations the user is a member of
- Visual indicators for the active organization
- Organization switcher in the header
- User profile management

### Sign-In Flow

- Existing users go directly to the dashboard after sign-in
- Can switch organizations anytime using the switcher

## Environment Variables

Copy `env.example` to `.env.local` and add your Clerk keys:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/select-organization
```

Get your keys from: https://dashboard.clerk.com

## Routes

- `/sign-in` - Sign in page
- `/sign-up` - Sign up page (redirects to `/select-organization` after
  completion)
- `/select-organization` - Organization selection page (protected)
- `/` - Main dashboard (protected)

## Organization Management

Users can:

- Create organizations
- Join organizations via invitation
- Switch between organizations
- View all their organizations
- See their role in each organization
- View member counts
