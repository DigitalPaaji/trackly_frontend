
import React from "react";

const Loder = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f172a]">
      <div className="relative">

        <div className="relative w-32 h-32">

          {/* First rotating circle */}
          <div
            className="absolute inset-0 rounded-full border-[3px] border-gray-100/10 border-r-cyan-400 border-b-cyan-400 animate-spin"
            style={{ animationDuration: "3s" }}
          />

          {/* Second rotating circle */}
          <div
            className="absolute inset-0 rounded-full border-[3px] border-gray-100/10 border-t-cyan-400 animate-spin"
            style={{
              animationDuration: "2s",
              animationDirection: "reverse",
            }}
          />

          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/10 via-transparent to-cyan-400/5 animate-pulse blur-sm" />

          {/* Center logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />
            </div>
          </div>

        </div>

        <p className="mt-8 text-center text-xs font-semibold tracking-[0.3em] text-cyan-400 animate-pulse">
          LOADING...
        </p>

      </div>
    </div>
  );
};

export default Loder;
