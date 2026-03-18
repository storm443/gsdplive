"use client";

import Link from "next/link";
import { FlaskConical, User, LogOut } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useState, useEffect } from "react";
import StaggeredMenu from "./StaggeredMenu/StaggeredMenu";
import { LoginModal } from "./LoginModal";
import { getToken, getMe, logout } from "../services/auth";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    // Check auth state
    const fetchUser = async () => {
      const token = getToken();
      if (token) {
        const userData = await getMe();
        setUser(userData);
      }
    };
    fetchUser();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Platform Overview", link: "/overview" },
    { label: "Disease Intelligence", link: "/intelligence" },
    { label: "Genetic Switch Engineering", link: "/engineering" },
    { label: "Interactive Lab", link: "/lab" },
    { label: "Healthcare Deployment", link: "/healthcare" },
    { label: "Research", link: "/research" },
    { label: "Developer Portal", link: "/dev" },
    { label: "Governance", link: "/governance" },
    { label: "Collaborate", link: "/collaborate" },
  ];

  const socialItems = [
    { label: "Investor Relations", link: "/investors" },
    { label: "Licensing", link: "/licensing" },
    { label: "News & Intelligence", link: "/news" },
    { label: "Careers", link: "/careers" },
    { label: "Contact", link: "/contact" },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled 
            ? "bg-background/95 backdrop-blur-md border-foreground/5 py-3" 
            : "bg-background/50 backdrop-blur-sm border-transparent py-5"
        }`}
      >
        <div className="max-w-[1800px] mx-auto flex items-center justify-between px-6 md:px-12">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 z-50 relative pointer-events-auto">
            <div className="p-2 bg-primary/10 rounded-lg group">
              <FlaskConical className="w-6 h-6 text-primary stroke-[2.5px] group-hover:rotate-12 transition-transform" />
            </div>
            <span className="font-space font-extrabold text-2xl tracking-tighter text-foreground">
              GSDP
            </span>
          </Link>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 z-50 relative pointer-events-auto">
            <ThemeToggle />
            
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-3 group relative">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-foreground text-sm font-medium">
                    <User className="w-4 h-4 text-primary" />
                    {user.name || user.email.split('@')[0]}
                  </div>
                  <button 
                    onClick={logout}
                    className="p-2 rounded-full hover:bg-red-500/10 text-foreground/50 hover:text-red-500 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setIsLoginOpen(true)}
                  className="px-5 py-2.5 bg-primary text-background text-sm font-bold rounded-lg hover:bg-white transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  Login
                </button>
              )}
            </div>

            <div className="ml-4 h-8 flex items-center">
              <StaggeredMenu 
                  items={menuItems}
                  socialItems={socialItems}
                  colors={['#082f49', '#0e7490', '#155e75']}
                  accentColor="#06b6d4"
                  menuButtonColor="currentColor"
                  openMenuButtonColor="currentColor"
              />
            </div>
          </div>
        </div>
      </nav>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
