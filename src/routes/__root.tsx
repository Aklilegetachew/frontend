import { createRootRoute, Link, Outlet } from '@tanstack/react-router';

export const Route = createRootRoute({
  component: () => (
    <>
      <nav className="flex gap-6 px-8 py-5 bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <Link 
            to="/" 
            className="text-slate-500 font-medium text-sm transition-colors hover:text-green-600 [&.active]:text-green-600 [&.active]:border-b-2 [&.active]:border-green-600 pb-1"
        >
          Home
        </Link>
        <Link 
            to="/transactionTabel" 
            className="text-slate-500 font-medium text-sm transition-colors hover:text-green-600 [&.active]:text-green-600 [&.active]:border-b-2 [&.active]:border-green-600 pb-1"
        >
          Transactions
        </Link>
      </nav>
      <main className="min-h-screen bg-slate-50">
        <Outlet />
      </main>
    </>
  ),
});
