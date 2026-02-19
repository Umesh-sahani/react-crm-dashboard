export default function Footer() {
  return (
    <footer className="h-10 bg-white dark:bg-dark-card border-t border-slate-200 dark:border-dark-border flex items-center justify-between px-4 md:px-6 shrink-0 sticky bottom-0 z-20 transition-colors duration-300">
      <p className="text-[11px] text-slate-400">
        © 2026 <span className="font-semibold text-slate-500 dark:text-slate-300">CRM Pro</span>. All rights reserved.
      </p>
      <p className="text-[11px] text-slate-400 hidden sm:block">
        v1.0.0 · Developed by <span className="font-medium text-primary">Umesh Sahani</span>
      </p>
    </footer>
  );
}
