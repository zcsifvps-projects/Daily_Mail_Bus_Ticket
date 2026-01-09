import React from 'react';
import {
  FaNewspaper,
  FaBusAlt,
  FaBoxOpen,
  FaBullhorn,
} from 'react-icons/fa';
import { ArrowRight } from 'lucide-react';

interface NewLandingProps {
  onEpaperClick: () => void;
  onBusClick: () => void;
  onCourierClick: () => void;
  onAdvertiseClick: () => void;
}

const NewLanding: React.FC<NewLandingProps> = ({
  onEpaperClick,
  onBusClick,
  onCourierClick,
  onAdvertiseClick,
}) => {
  return (
    <div className="min-h-screen relative overflow-hidden font-sans bg-[#00a8eb] px-4 sm:px-6 lg:px-16 py-8 sm:py-12">

      {/* Background Accent Blurs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-15%] left-[-15%] w-[50%] h-[50%] bg-white/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-15%] right-[-15%] w-[50%] h-[50%] bg-sky-400/20 rounded-full blur-[120px]" />
      </div>

      {/* Main Layout */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch gap-12">

        {/* Left Column – Vertically aligned with cards */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="w-full max-w-sm sm:max-w-md mb-6">
              <div
                className="w-full h-[180px] sm:h-[260px] lg:h-[400px] bg-cover bg-center rounded-3xl"
                style={{
                  backgroundImage:
                    "url('https://res.cloudinary.com/dsztrq47q/image/upload/v1765523284/448548081_859939552834338_4471402166259621762_n.jpg_geqktg.jpg')",
                  maskImage:
                    'radial-gradient(ellipse at center, black 40%, transparent 75%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse at center, black 40%, transparent 75%)',
                }}
              />
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-serif font-bold text-white mb-4">
              Integrated{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-100">
                Portal
              </span>
            </h1>

            <p className="text-blue-50 text-sm sm:text-base font-light max-w-md">
              Select a service to access your integrated dashboard
            </p>
          </div>
        </div>

        {/* Right Column – Cards */}
        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* E-Paper */}
          <button
            onClick={onEpaperClick}
            className="group bg-white aspect-square shadow-md hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center justify-center gap-3 rounded-xl p-4 sm:p-6"
          >
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-blue-50 text-[#00a8eb] rounded-full flex items-center justify-center group-hover:bg-[#00a8eb] group-hover:text-white transition-all">
              <FaNewspaper size={28} />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-slate-800 text-center">
              E-Paper
            </h3>
            <span className="flex items-center gap-1 text-[#00a8eb] font-bold uppercase tracking-widest text-[10px] sm:text-xs">
              Access <ArrowRight size={12} />
            </span>
          </button>

          {/* Bus Booking */}
          <button
            onClick={onBusClick}
            className="group bg-white aspect-square shadow-md hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center justify-center gap-3 rounded-xl p-4 sm:p-6"
          >
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <FaBusAlt size={28} />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-slate-800 text-center">
              Bus Tickets
            </h3>
            <span className="flex items-center gap-1 text-emerald-600 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
              Access <ArrowRight size={12} />
            </span>
          </button>

          {/* Courier */}
          <button
            onClick={onCourierClick}
            className="group bg-white aspect-square shadow-md hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center justify-center gap-3 rounded-xl p-4 sm:p-6"
          >
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-pink-50 text-[rgb(218,65,128)] rounded-full flex items-center justify-center group-hover:bg-[rgb(218,65,128)] group-hover:text-white transition-all">
              <FaBoxOpen size={28} />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-slate-800 text-center">
              Courier
            </h3>
            <span className="flex items-center gap-1 text-[rgb(218,65,128)] font-bold uppercase tracking-widest text-[10px] sm:text-xs">
              Access <ArrowRight size={12} />
            </span>
          </button>

          {/* Advertise */}
          <button
            onClick={onAdvertiseClick}
            className="group bg-white aspect-square shadow-md hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center justify-center gap-3 rounded-xl p-4 sm:p-6"
          >
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all">
              <FaBullhorn size={28} />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-slate-800 text-center">
              Advertise
            </h3>
            <span className="flex items-center gap-1 text-purple-600 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
              Connect <ArrowRight size={12} />
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default NewLanding;
