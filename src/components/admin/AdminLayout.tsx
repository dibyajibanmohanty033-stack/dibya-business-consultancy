import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  FileEdit,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { ADMIN_EMAIL } from '../../data/seed';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import { BrandLogo } from '../BrandLogo';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/leads', label: 'Leads', icon: Users, end: false },
  { to: '/admin/content', label: 'Content & Packages', icon: FileEdit, end: false },
  { to: '/admin/settings', label: 'Settings', icon: Settings, end: false },
];

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function verifySession() {
      if (!isSupabaseConfigured || !supabase) {
        if (mounted) {
          setAuthorized(false);
          setChecking(false);
          navigate('/admin/login', { replace: true });
        }
        return;
      }

      const { data } = await supabase.auth.getSession();
      const email = data.session?.user?.email?.toLowerCase();

      if (email === ADMIN_EMAIL.toLowerCase()) {
        if (mounted) {
          setAuthorized(true);
          setChecking(false);
        }
      } else {
        if (data.session) {
          await supabase.auth.signOut();
        }
        if (mounted) {
          setAuthorized(false);
          setChecking(false);
          navigate('/admin/login', { replace: true });
        }
      }
    }

    verifySession();

    const sub = supabase?.auth.onAuthStateChange((_event, session) => {
      const email = session?.user?.email?.toLowerCase();
      if (email !== ADMIN_EMAIL.toLowerCase()) {
        setAuthorized(false);
        navigate('/admin/login', { replace: true });
      }
    });

    return () => {
      mounted = false;
      sub?.data.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleLogout = async () => {
    await supabase?.auth.signOut();
    navigate('/admin/login', { replace: true });
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-sm font-semibold text-slate-500">Verifying admin access...</div>
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="min-h-screen bg-slate-50 text-ink lg:flex">
      {/* Mobile Topbar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <BrandLogo />
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="rounded-xl border border-slate-200 p-2 text-slate-700"
          aria-label="Toggle admin menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? 'fixed inset-0 z-40 block bg-slate-900/40 lg:static lg:bg-transparent' : 'hidden lg:block'
        } lg:w-64 lg:shrink-0`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          className="flex h-full w-64 flex-col justify-between border-r border-slate-200 bg-white p-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="hidden lg:block px-2 py-2">
              <BrandLogo />
              <span className="mt-2 inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                Admin Panel
              </span>
            </div>

            <nav className="mt-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? 'brand-gradient-bg text-white shadow-sm'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2 border-t border-slate-200 pt-4">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <ExternalLink className="h-4 w-4" />
              View Live Site
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
