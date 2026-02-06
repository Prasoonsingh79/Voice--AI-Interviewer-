import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    providers: [],
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
            if (isOnDashboard) {
                if (isLoggedIn) return true;
                return false; // Redirect unauthenticated users to login page
            } else if (isLoggedIn) {
                // Redirect logged-in users to dashboard if they access login/signup
                if (nextUrl.pathname === '/login' || nextUrl.pathname === '/signup' || nextUrl.pathname === '/') {
                    // Keep home public? Usually landing page is at /. 
                    // The prompt implies a dashboard after login.
                    // If they are at login/signup, go to dashboard.
                    if (nextUrl.pathname !== '/') {
                        return Response.redirect(new URL('/dashboard', nextUrl));
                    }
                }
            }
            return true;
        },
    },
} satisfies NextAuthConfig;
