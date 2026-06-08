import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import CategoryChip from "./CategoryChip";

const TOOLTIP_WIDTH = 266;
const TOOLTIP_HEIGHT = 170;
const GAP = 6;

const ChipGroup = ({ items = [], maxLimit = 2, title, menuPortalTargetId }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, flipped: false });
  const triggerRef = useRef(null);
  const visibleItems = items.slice(0, maxLimit);

const calcPosition = () => {
  if (!triggerRef.current) return;
  const rect = triggerRef.current.getBoundingClientRect();

  let x = rect.right + GAP;
  let y = rect.top + rect.height / 2; // align arrow with chip center
  let flipped = false;

  // flip if overflowing right
  if (x + TOOLTIP_WIDTH > window.innerWidth - GAP) {
    x = rect.left - TOOLTIP_WIDTH - GAP;
    flipped = true;
  }

  // clamp vertical position (but keep relative to trigger)
  const halfHeight = TOOLTIP_HEIGHT / 2;
  const minY = halfHeight + GAP;
  const maxY = window.innerHeight - halfHeight - GAP;

  if (y < minY) y = minY;
  if (y > maxY) y = maxY;

  setTooltip({ x, y, flipped });
};


  useEffect(() => {
    if (!showTooltip) return;
    calcPosition();
    window.addEventListener("resize", calcPosition);
    window.addEventListener("scroll", calcPosition, true);
    return () => {
      window.removeEventListener("resize", calcPosition);
      window.removeEventListener("scroll", calcPosition, true);
    };
  }, [showTooltip]);

  const getPortalTarget = () => {
    if (!menuPortalTargetId) return document.body;
    const element = document.getElementById(menuPortalTargetId);
    if (
      element &&
      (element.tagName === "TBODY" ||
        element.closest("table") ||
        element.style.position === "relative" ||
        element.style.overflow === "hidden")
    ) {
      return document.body;
    }
    return element || document.body;
  };

  return (
    <div className="flex gap-1 flex-wrap">
      {visibleItems.map((item) => (
        <CategoryChip
          key={item.id || item.name}
          text={item.name}
          className="text-primary100 bg-[#F4F1F1]"
        />
      ))}

      {items.length > maxLimit && (
        <div
          ref={triggerRef}
          className="relative"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <div className="text-primary100 bg-[#F4F1F1] text-[10px] p-1 rounded-md cursor-pointer">
            <span className="relative">+</span> More
          </div>

          {showTooltip &&
            createPortal(
              <div
                className="fixed z-[9999]"
                style={{
                  left: tooltip.x,
                  top: tooltip.y,
                  transform: "translateY(-50%)",

                }}
              >
                {/* Arrow */}
                <div
                  className={`absolute top-1/2 -translate-y-1/2 ${
                    tooltip.flipped
                      ? "right-0 translate-x-full"
                      : "left-0 -translate-x-full"
                  }`}
                >
                  <div
                    className={`border-t-[6px] border-b-[6px] border-t-transparent border-b-transparent ${
                      tooltip.flipped
                        ? "border-l-[6px] border-l-white"
                        : "border-r-[6px] border-r-white"
                    }`}
                  ></div>
                </div>

                {/* Tooltip */}
                <div className="w-[266px] max-h-[170px] bg-white p-[10px] rounded-lg shadow-md flex flex-col gap-2 overflow-auto">
                  {title && (
                    <div className="text-[#666F8D] border-b border-[#F7F8FA] pb-2 text-[10px]">
                      {title}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {items.map((item) => (
                      <CategoryChip
                        key={item.id || item.name}
                        text={item.name}
                        className="text-primary100 bg-[#F4F1F1]"
                      />
                    ))}
                  </div>
                </div>
              </div>,
              getPortalTarget()
            )}
        </div>
      )}
    </div>
  );
};

export default ChipGroup;