export default function FastLoading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="h-10 w-10 animate-spin border-t-transparent rounded-full border-[4px] border-indigo-600" />
    </div>
  );
}