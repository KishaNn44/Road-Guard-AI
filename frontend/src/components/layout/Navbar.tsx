import { useState } from "react";
import { Bell, Search, SunMedium, MoonStar, Palette } from "lucide-react";
import { useTheme } from "../../context/useTheme";
import { useLocation, useNavigate } from "react-router-dom";

const themeOptions = [
  { label: "Dark", value: "dark" },
  { label: "Light", value: "light" },
  { label: "Monochrome", value: "monochrome" },
] as const;

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [globalSearch, setGlobalSearch] = useState("");
  const pageTitle = location.pathname === "/"
    ? "Dashboard"
    : location.pathname.split("/")[1]?.replace(/^\w/, (letter) => letter.toUpperCase()) ?? "Dashboard";

  return (
    <header className="theme-header sticky top-0 z-20 flex min-h-[68px] items-center justify-between gap-4 border-b px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-4">
        <div className="hidden min-w-[120px] lg:block">
          <p className="theme-text text-sm font-semibold">{pageTitle}</p>
          <p className="theme-subtle text-[11px]">Road safety operations</p>
        </div>
        <form
          className="hidden max-w-[360px] flex-1 items-center gap-3 rounded-xl px-4 py-2.5 theme-search-box sm:flex"
          onSubmit={(event) => {
            event.preventDefault();
            navigate(`/history?q=${encodeURIComponent(globalSearch.trim())}`);
          }}
        >
          <Search size={18} className="theme-muted" />
          <input
            type="search"
            placeholder="Search records..."
            aria-label="Search records"
            value={globalSearch}
            onChange={(event) => setGlobalSearch(event.target.value)}
            className="w-full bg-transparent text-sm outline-none theme-text theme-placeholder"
          />
          <button type="submit" className="sr-only">Search</button>
          <kbd className="theme-shortcut hidden rounded border px-1.5 py-0.5 text-[10px] xl:inline">↵</kbd>
        </form>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-0.5 rounded-xl border theme-toggle-panel p-1">
          {themeOptions.map((option) => {
            const active = theme === option.value;
            const Icon = option.value === "dark" ? MoonStar : option.value === "light" ? SunMedium : Palette;

            return (
              <button
                key={option.value}
                type="button"
                className={`flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition sm:gap-2 sm:px-3 sm:text-sm ${
                  active ? "theme-toggle-active" : "theme-toggle-inactive"
                }`}
                onClick={() => setTheme(option.value)}
                title={`Switch to ${option.label} theme`}
                aria-pressed={active}
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{option.label}</span>
              </button>
            );
          })}
        </div>

        <button className="theme-notifications relative hidden h-10 w-10 items-center justify-center rounded-xl sm:flex" aria-label="Notifications">
          <Bell className="theme-muted" size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500 ring-2 ring-white"></span>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">K</div>
          <div className="hidden sm:block">
            <h3 className="theme-text text-sm font-semibold leading-tight">Kishan Sah</h3>
            <p className="theme-subtle mt-0.5 text-[11px]">Independent Developer</p>
          </div>
        </div>
      </div>
    </header>
  );
}