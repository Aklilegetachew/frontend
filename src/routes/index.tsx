import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] font-sans text-center px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-green-600 tracking-tight mb-4">Welcome to Loger System</h1>
      <p className="text-lg text-slate-600 mb-8 max-w-lg">
        Navigate to the Transactions tab to view the secure data table records.
      </p>
      <Link 
        to="/transactionTabel" 
        className="inline-flex items-center justify-center rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-green-600 text-primary-foreground hover:bg-green-600/90 h-10 px-8 py-2 shadow-lg hover:-translate-y-0.5"
      >
        View Transactions
      </Link>
    </div>
  );
}
