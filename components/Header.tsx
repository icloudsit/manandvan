"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE, hoursSummary, telHref } from "@/lib/site";
import { SERVICES } from "@/lib/data";
import { ChevronDown, Menu, Phone, Truck, X } from "./icons";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/areas", label: "Areas" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-item">
            <Truck size={15} /> Man and Van, Removals &amp; Courier across Oxfordshire
          </span>
          <span className="topbar-item topbar-hours">
            {hoursSummary()}
          </span>
          <a className="topbar-item topbar-phone" href={telHref()}>
            <Phone size={15} /> {SITE.phone}
          </a>
        </div>
      </div>

      <div className="header-main">
        <div className="container header-inner">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark">
              <Truck size={22} />
            </span>
            <span className="brand-text">
              <span className="brand-name">Man &amp; Van</span>
              <span className="brand-sub">Oxfordshire</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Main navigation">
            {NAV.map((item) =>
              item.label === "Services" ? (
                <div
                  key={item.href}
                  className="nav-item has-dropdown"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`nav-link ${isActive(item.href) ? "active" : ""}`}
                  >
                    {item.label}
                    <ChevronDown size={14} />
                  </Link>
                  <div className={`dropdown ${servicesOpen ? "open" : ""}`}>
                    {SERVICES.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="dropdown-link">
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${isActive(item.href) ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="header-actions">
            <a
              href={telHref()}
              className="btn btn-primary btn-call"
              aria-label={`Call ${SITE.phone}`}
            >
              <Phone size={18} />
              <span>{SITE.phone}</span>
            </a>
            <button
              className="nav-toggle"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          <nav aria-label="Mobile navigation">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`mobile-link ${isActive(item.href) ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mobile-divider" />
            <p className="mobile-label">Our services</p>
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="mobile-link mobile-link-sub"
                onClick={() => setOpen(false)}
              >
                {s.name}
              </Link>
            ))}
            <div className="mobile-divider" />
            <a href={telHref()} className="btn btn-primary btn-block">
              <Phone size={18} /> Call {SITE.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
