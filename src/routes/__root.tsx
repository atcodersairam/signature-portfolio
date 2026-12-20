import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101820] px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-[#C5A46D]">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-[#F5F1E8]">Page not found</h2>
        <p className="mt-2 text-sm text-[#A7A7A3]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-sm bg-[#C5A46D] px-5 py-2.5 text-sm font-medium text-[#101820] transition-colors hover:bg-[#d4b57c]"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101820] px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-[#F5F1E8]">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-[#A7A7A3]">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-sm bg-[#C5A46D] px-4 py-2 text-sm font-medium text-[#101820] transition-colors hover:bg-[#d4b57c]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-sm border border-[#A7A7A3]/40 bg-transparent px-4 py-2 text-sm font-medium text-[#F5F1E8] transition-colors hover:bg-white/5"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title:
          "Thalapathy Vijay — From Cinema to Public Life | An Era of Cinema. A New Chapter.",
      },
      {
        name: "description",
        content:
          "A premium digital archive celebrating the cinematic legacy and public journey of Thalapathy Vijay — from Tamil cinema icon to political leadership.",
      },
      { name: "author", content: "Thalapathy Vijay Archive" },
      {
        property: "og:title",
        content: "Thalapathy Vijay — From Cinema to Public Life",
      },
      {
        property: "og:description",
        content:
          "Celebrating the journey, influence, and evolving public legacy of Thalapathy Vijay.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Thalapathy Vijay — From Cinema to Public Life",
      },
      {
        name: "theme-color",
        content: "#101820",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#101820] text-[#F5F1E8] antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
