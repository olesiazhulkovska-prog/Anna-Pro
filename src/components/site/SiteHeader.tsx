import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { exploreState, SET_INTEREST_EVENT, siteLabels, stateGroups } from "@/lib/site-data";
import { logoUrl, portraitUrl } from "@/lib/site-images";

let menuClosedFlag = false;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menuOff, setMenuOffState] = useState(menuClosedFlag);
  const setMenuOff = (value: boolean) => {
    menuClosedFlag = value;
    setMenuOffState(value);
  };
  const close = () => setOpen(false);
  const [hidden, setHidden] = useState(false);
  const [stuck, setStuck] = useState(false);
  const openRef = useRef(open);
  openRef.current = open;
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const delta = y - last;
      setStuck(y >= 80);
      if (y < 80 || openRef.current) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6 || y < 80) last = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hasForm = pathname !== "/privacy";

  const cta = hasForm ? (
    <a href="#request" className="button button-primary nav-cta" onClick={close}>
      Записатися
    </a>
  ) : (
    <Link to="/" hash="request" className="button button-primary nav-cta" onClick={close}>
      Записатися
    </Link>
  );

  return (
    <header className={`site-header${pathname === "/" ? " site-header-editorial" : ""}${hidden ? " is-hidden" : ""}${stuck ? " is-stuck" : ""}`}>
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="Анна Саєнко — головна" onClick={close}>
          <img src={logoUrl} alt="Анна Саєнко" />
        </Link>
        <nav className="desktop-nav" aria-label="Головна навігація">
          <div className={"nav-dropdown" + (menuOff ? " is-closed" : "")}>
            <button type="button" onMouseEnter={() => setMenuOff(false)} onFocus={() => setMenuOff(false)}>
              Що з тобою зараз? <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div
              className="dropdown-panel dropdown-mega"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) {
                  setMenuOff(true);
                  (document.activeElement as HTMLElement | null)?.blur();
                }
              }}
            >
              <div className="dropdown-columns">
                {stateGroups.map((group) => (
                  <div className="dropdown-group" key={group.title}>
                    <span className="dropdown-group-label">{group.title}</span>
                    {group.states.map((state) => (
                      <Link to={state.to} className="dropdown-state" key={state.to}>
                        <span className="dropdown-state-name">{state.name}</span>
                        <span className="dropdown-state-quote">{state.quote}</span>
                      </Link>
                    ))}
                  </div>
                ))}
                <Link to={exploreState.to} className="dropdown-explore">
                  <span className="dropdown-state-name">{exploreState.name}</span>
                  <span className="dropdown-state-quote">{exploreState.quote}</span>
                </Link>
                <Link to="/boosting-self-esteem" className="dropdown-explore">
                  <span className="dropdown-state-name">21 день зарядки</span>
                  <span className="dropdown-state-quote">Telegram-бот, щоб прокачати м'яз впевненості</span>
                </Link>
              </div>
              <aside className="dropdown-aside">
                <img src={portraitUrl} alt="Анна Саєнко" loading="lazy" />
                <p>Не знаєш, що обрати?</p>
                <a
                  href={hasForm ? "#request" : "/#request"}
                  className="button button-primary"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent(SET_INTEREST_EVENT, {
                        detail: { interest: "Не знаю, допоможи обрати" },
                      }),
                    )
                  }
                >
                  Напиши мені
                </a>
              </aside>
            </div>
          </div>
          <Link to="/" hash="methodology">
            Методологія ЗМІСТ
          </Link>
          <Link to="/" hash="about">
            Про мене
          </Link>
          <Link to="/dlya-fakhivtsiv">{siteLabels.experts}</Link>
          {cta}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open ? (
        <nav className="mobile-nav" aria-label="Мобільна навігація">
          <details className="mobile-nav-section">
            <summary>
              Що з тобою зараз? <ChevronDown size={16} aria-hidden="true" />
            </summary>
            {stateGroups.map((group) => (
              <div className="mobile-nav-group" key={group.title}>
                <span className="dropdown-group-label">{group.title}</span>
                {group.states.map((state) => (
                  <Link to={state.to} onClick={close} key={state.to}>
                    {state.name}
                  </Link>
                ))}
              </div>
            ))}
            <Link to={exploreState.to} onClick={close}>
              {exploreState.name}
            </Link>
            <Link to="/boosting-self-esteem" onClick={close}>
              21 день зарядки
            </Link>
          </details>
          <Link to="/" hash="methodology" onClick={close}>
            Методологія ЗМІСТ
          </Link>
          <Link to="/" hash="about" onClick={close}>
            Про мене
          </Link>
          <Link to="/dlya-fakhivtsiv" onClick={close}>
            {siteLabels.experts}
          </Link>
          {cta}
        </nav>
      ) : null}
    </header>
  );
}
