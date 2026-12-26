import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-base-300 bg-base-100/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 transition-all hover:opacity-80"
          >
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
              <MessageSquare className="size-5 text-primary" />
            </div>
            <h1 className="text-lg font-bold">SayHi</h1>
          </Link>
        </div>

        <nav className="flex items-center gap-2" aria-label="Main navigation">
          <Link
            to="/settings"
            className="btn btn-sm gap-2 transition-colors"
            aria-label="Settings"
          >
            <Settings className="size-4" />
            <span className="hidden sm:inline">Settings</span>
          </Link>

          {authUser && (
            <>
              <Link
                to="/profile"
                className="btn btn-sm gap-2"
                aria-label="Profile"
              >
                <User className="size-5" />
                <span className="hidden sm:inline">Profile</span>
              </Link>

              <button
                type="button"
                className="btn btn-sm btn-ghost gap-2"
                onClick={() => logout?.()}
                aria-label="Logout"
              >
                <LogOut className="size-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
