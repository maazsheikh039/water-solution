export function Footer({ t, onAdminClick }) {
  return (
    <footer className="mt-auto border-t border-[#BAE6FD] bg-white">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <span className="text-[18px] font-medium text-[#334155]">
          {t.footerText}
        </span>
        <button
          id="footer-admin-link"
          type="button"
          onClick={onAdminClick}
          className="tap-target px-3 rounded-lg text-[18px] font-semibold text-[#0369A1] underline underline-offset-4 hover:bg-[#F0F9FF] transition-colors shrink-0"
        >
          {t.adminLogin}
        </button>
      </div>
    </footer>
  );
}
