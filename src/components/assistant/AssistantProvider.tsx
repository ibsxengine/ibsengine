"use client";
import { IBSCube } from "./IBSCube";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AssistantPanel } from "./AssistantPanel";
type AssistantState = { heroVisible: boolean; setHeroVisible: (visible: boolean) => void; open: boolean; setOpen: (open: boolean) => void };
const AssistantContext = createContext<AssistantState | null>(null);
export function useAssistant() { const value = useContext(AssistantContext); if (!value) throw new Error("useAssistant debe usarse dentro de AssistantProvider"); return value; }
export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [heroVisible, setHeroVisible] = useState(pathname === "/");
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [readyPath, setReadyPath] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formFocused, setFormFocused] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const reportHero = useCallback((visible: boolean) => setHeroVisible(visible), []);
  const open = openPath === pathname;
  const setOpen = useCallback((next: boolean) => {
    if (next) {
      window.history.pushState({ ...(window.history.state ?? {}), ibsAssistantPanel: true }, "", "#assistant-panel");
      setOpenPath(pathname);
    } else {
      setOpenPath(null);
      if (window.history.state?.ibsAssistantPanel) window.history.back();
    }
  }, [pathname]);
  useEffect(() => { const timer = window.setTimeout(() => setReadyPath(pathname), pathname === "/" ? 0 : 1500); return () => window.clearTimeout(timer); }, [pathname]);
  useEffect(() => { const onPopState = () => setOpenPath(null); window.addEventListener("popstate", onPopState); return () => window.removeEventListener("popstate", onPopState); }, []);
  useEffect(() => {
    const onMenu = (event: Event) => setMenuOpen((event as CustomEvent<boolean>).detail);
    const isFormField = (target: EventTarget | null) => target instanceof HTMLElement && target.matches("input,textarea,select,[contenteditable=true]");
    const onFocusIn = (event: FocusEvent) => setFormFocused(isFormField(event.target));
    const onFocusOut = (event: FocusEvent) => setFormFocused(isFormField(event.relatedTarget));
    const onResize = () => setKeyboardOpen(Boolean(window.visualViewport && window.visualViewport.height < window.innerHeight * 0.72));
    document.addEventListener("ibs:menu", onMenu); document.addEventListener("focusin", onFocusIn); document.addEventListener("focusout", onFocusOut); window.visualViewport?.addEventListener("resize", onResize);
    return () => { document.removeEventListener("ibs:menu", onMenu); document.removeEventListener("focusin", onFocusIn); document.removeEventListener("focusout", onFocusOut); window.visualViewport?.removeEventListener("resize", onResize); };
  }, []);
  const [hint, setHint] = useState(false);
  useEffect(() => {
    let hideTimer = 0;
    const showTimer = window.setTimeout(() => {
      if (sessionStorage.getItem("ibs-assistant-hint")) return;
      setHint(true);
      hideTimer = window.setTimeout(() => {
        sessionStorage.setItem("ibs-assistant-hint", "1");
        setHint(false);
      }, 4000);
    }, 0);
    return () => { window.clearTimeout(showTimer); window.clearTimeout(hideTimer); };
  }, []);
  const visibleHero = pathname === "/" && heroVisible;
  const showLauncher = readyPath === pathname && !visibleHero && !menuOpen && !formFocused && !keyboardOpen;
  return <AssistantContext.Provider value={{ heroVisible: visibleHero, setHeroVisible: reportHero, open, setOpen }}>
    {children}
    {showLauncher && (
      <div className={`assistant-launcher fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-[180] flex items-center gap-2 sm:right-6 sm:bottom-6 ${open ? "invisible" : "visible"}`}>
        {hint && !open && (
          <span className="rounded-full border border-white/15 bg-navy px-3 py-1.5 text-xs text-white shadow-lg">Pulsa para contactar</span>
        )}
        <button
          type="button"
          aria-label="Abrir asistente y opciones de contacto"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          aria-hidden={open}
          tabIndex={open ? -1 : 0}
          className="flex size-14 items-center justify-center rounded-full border border-gold-to/70 bg-navy shadow-[0_8px_32px_rgba(0,0,0,.4)] transition-transform duration-250 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-to sm:size-16"
        >
          <IBSCube size={44} className="size-11" variant="launcher" />
        </button>
      </div>
    )}
    {open && <AssistantPanel section={pathname === "/" ? "Inicio" : (pathname.split("/").filter(Boolean)[0]?.replaceAll("-", " ") ?? "IBS Engine")} onClose={() => setOpen(false)} />}
  </AssistantContext.Provider>;
}

