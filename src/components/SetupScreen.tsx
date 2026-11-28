// Production build without Supabase config: never show a broken site or a
// dashboard. Tell the site owner what to add instead.
export function SetupScreen() {
  return (
    <div className="min-h-screen grid place-items-center px-6 bg-bone-50">
      <div className="card max-w-lg w-full p-8 md:p-10 text-center">
        <h1 className="display-md">This website isn't connected to its database yet.</h1>
        <p className="mt-4 text-sm text-ink-500 leading-relaxed">
          Site owner: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your hosting environment
          variables, then redeploy.
        </p>
      </div>
    </div>
  );
}
