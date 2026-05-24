export default function DashboardLoading() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-700 border-t-[#1DB954]" />
        <p className="text-sm text-zinc-500">Loading your dashboard...</p>
      </div>
    </div>
  );
}
