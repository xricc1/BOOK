import React, { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';

const DISMISS_KEY = 'knihovna_instalace_skryto_v1';

const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;

const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function wasDismissed() {
  try {
    return localStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Offer to install the app to the home screen. Android / Chrome / Edge get a real
 * "Install" button; iPhone gets a short how-to (Safari has no install button for websites).
 */
export function InstallPrompt() {
  const [deferred, setDeferred] = useState(null);
  const [hidden, setHidden] = useState(() => isStandalone() || wasDismissed());
  const [showIos] = useState(() => isIos() && !isStandalone());

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setDeferred(null);
      setHidden(true);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (hidden || (!deferred && !showIos)) return null;

  const dismiss = () => {
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch { /* not important */ }
    setHidden(true);
  };

  const install = async () => {
    deferred.prompt();
    const { outcome } = await deferred.userChoice.catch(() => ({ outcome: 'dismissed' }));
    setDeferred(null);
    if (outcome === 'accepted') setHidden(true);
  };

  return (
    <div className="max-w-3xl mx-auto mt-5 bg-black-card border border-black-border rounded-2xl p-3.5 flex items-center gap-3">
      <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" className="w-11 h-11 rounded-xl shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white">Nainstaluj si Knihovnu</p>
        {deferred ? (
          <p className="text-xs text-zinc-400">Ikonka na ploše a knihovna funguje i bez internetu.</p>
        ) : (
          <p className="text-xs text-zinc-400 flex items-center gap-1 flex-wrap">
            V Safari klepni na <Share size={13} className="inline text-sky-400" /> Sdílet a pak
            „Přidat na plochu“.
          </p>
        )}
      </div>
      {deferred && (
        <button
          onClick={install}
          className="shrink-0 flex items-center gap-1.5 bg-wine-700 hover:bg-wine-600 text-white text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer min-h-[38px]"
        >
          <Download size={14} />
          Instalovat
        </button>
      )}
      <button onClick={dismiss} aria-label="Skrýt" className="shrink-0 text-zinc-500 hover:text-white p-1.5 cursor-pointer">
        <X size={16} />
      </button>
    </div>
  );
}
