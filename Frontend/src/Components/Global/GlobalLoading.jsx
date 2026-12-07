export default function GlobalLoading({  label = 'Loading...' }) {

  return (
    <div className="flex h-screen  min-h-[280px] w-full flex-col items-center justify-center py-12">
      <div className="h-10 w-10 animate-spin rounded-full border-[4px] border-t-white border-indigo-600" />
      {label && (
        <p className="mt-3 text-xs uppercase tracking-[0.18em] font-semibold text-neutral-400">
          {label}
        </p>
      )}
    </div>
  );
}