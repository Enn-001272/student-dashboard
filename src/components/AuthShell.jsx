import Logo from "./Logo";

export default function AuthShell({ title, subtitle, footer, children }) {
  return (
    <div className="grid min-h-screen place-items-center bg-bg px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-2xl border border-line bg-surf p-6 shadow-sm">
          <h1 className="text-xl font-semibold">{title}</h1>
          <p className="mb-4 mt-1 text-sm text-mut">{subtitle}</p>
          {children}
        </div>
        <p className="mt-4 text-center text-sm text-mut">{footer}</p>
      </div>
    </div>
  );
}
