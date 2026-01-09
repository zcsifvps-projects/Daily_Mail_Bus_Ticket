import React, { useRef } from 'react';
import { Menu, User, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* ------------------------------------------------------------------ */
/* COLOR CONSTANTS                                                     */
/* ------------------------------------------------------------------ */
const PRIMARY_BLUE = 'bg-[rgb(0,172,238)]';
const PRIMARY_BLUE_TEXT = 'text-[rgb(0,172,238)]';

const HEADER_LOGO_URL =
  'https://res.cloudinary.com/dsztrq47q/image/upload/v1765877839/web-logo_c2dxif.jpg';

/* ------------------------------------------------------------------ */
/* PROPS                                                              */
/* ------------------------------------------------------------------ */
interface HeaderProps {
  onHomeClick: () => void;
  isEpaper: boolean;
}

/* ------------------------------------------------------------------ */
/* HEADER COMPONENT                                                    */
/* ------------------------------------------------------------------ */
const Header: React.FC<HeaderProps> = ({ onHomeClick, isEpaper }) => {
  const headerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const date = new Date();
  const formattedDate = `${date.getDate()} ${date.toLocaleString('en-US', {
    month: 'short',
  })}, ${date.getFullYear()}`;

  const handleUserClick = () => {
    navigate('/dashboard'); // Navigate directly to EpaperUserDashboard
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full ${PRIMARY_BLUE} shadow-md`}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* TOP BAR */}
        <div className="flex items-center justify-between h-[90px] border-b border-white/20">
          {/* LEFT */}
          <div className="flex items-center">
            <button className="p-2 md:hidden mr-4 text-white">
              <Menu size={22} />
            </button>

            <img
              src={HEADER_LOGO_URL}
              alt="Logo"
              className="h-[60px] cursor-pointer"
              onClick={onHomeClick}
            />

            {isEpaper && (
              <div className="hidden md:flex items-center ml-6 text-white font-bold">
                <Calendar size={16} className="mr-2" />
                {formattedDate}
              </div>
            )}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleUserClick}
              className={`bg-white ${PRIMARY_BLUE_TEXT} px-5 py-2 rounded-xl font-bold`}
            >
              <User size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
