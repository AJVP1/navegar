import { Link } from "react-router-dom";

type HeaderProps = {
  onMenuClick?: () => void;
};

export const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#1d2554] text-white mx-auto flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Abrir menú"
          >
            <span className="material-symbols-outlined text-white">menu</span>
          </button>
        )}
        <Link className="flex items-center gap-4" to="/">
          <div>
            <p className="mt-0 text-2xl font-bold hidden sm:block">
              Teoría para Navegación a Timonel
            </p>
            <p className="mt-0 text-lg font-bold sm:hidden">UBA</p>
            <p className="text-base text-gray-400 font-medium mt-0 ml-1 hidden sm:block">
              Buenos Aires, Argentina
            </p>
          </div>
        </Link>
      </div>
    </header>
  );
};
