"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";

function ServiceTabs({ tabsData }) {
  const [selectedTab, setSelectedTab] = useState("Cap Embroidery Digitizing");
  const [isAnimating, setIsAnimating] = useState(false);

  const tabs = tabsData;

  const handleTabClick = (tabName) => {
    setIsAnimating(true);
    setSelectedTab(tabName);
    setTimeout(() => setIsAnimating(false), 300);
  };

  // Auto change tabs every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setSelectedTab((prevTab) => {
        const currentIndex = tabs.findIndex((t) => t.name === prevTab);
        const nextIndex = (currentIndex - 1 + tabs.length) % tabs.length; // anticlockwise
        return tabs[nextIndex].name;
      });
      setTimeout(() => setIsAnimating(false), 300);
    }, 3000);

    return () => clearInterval(interval); // cleanup on unmount
  }, [tabs]);

  const currentTab = tabs.find((tab) => tab.name === selectedTab);

  return (
    <div className="flex items-center justify-center">
      {/* Main circular content */}
      <div className="relative w-[600px] h-[600px] border-[3px] border-[#44ABE0] rounded-full">
        {/* Background Content */}
        <div
          className="w-[485px] h-[485px] rounded-full flex items-center justify-center text-center text-white p-6 shadow-lg m-auto absolute top-0 bottom-0 left-0 right-0"
          style={{
            background:
              "linear-gradient(214deg, #0E6ACE 14.96%, #004188 82.66%)",
          }}
        >
          <div>
            <h3
              className={`text-[25px] text-[#fff] font-extrabold transition-opacity duration-300 ${
                isAnimating
                  ? "opacity-0 translate-y-2"
                  : "opacity-100 translate-y-0"
              }`}
            >
              {!isAnimating && currentTab?.name}
            </h3>

            <p
              className={`mt-2 text-[16px] text-[#fff] font-medium leading-[18px] transition-opacity duration-300 ${
                isAnimating
                  ? "opacity-0 translate-y-2"
                  : "opacity-100 translate-y-0"
              }`}
            >
              {!isAnimating &&
                (currentTab?.description ||
                  "Select a category to see details.")}
            </p>
          </div>
        </div>

        {/* Circular Tabs */}
        <div className="absolute inset-0 flex items-center justify-center">
          {tabs.map((tab, index) => {
            const angle = index < 4 ? 135 + index * 30 : 315 + (index - 4) * 30;
            const radius = 300;
            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = radius * Math.sin((angle * Math.PI) / 180);

            return (
              <div
                key={tab.name}
                onClick={() => handleTabClick(tab.name)}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  cursor: "pointer",
                }}
                className={`absolute w-16 h-16 rounded-full flex items-center justify-center text-white text-xs shadow-md transition-transform duration-300 ${
                  selectedTab === tab.name
                    ? "bg-primary"
                    : "border border-[#D9D9D9] bg-white "
                }`}
              >
                <div className="text-2xl">
                  {selectedTab === tab.name ? (
                    <Image
                      src={tab.hoverIcon}
                      alt={tab.name}
                      width={35}
                      height={35}
                    />
                  ) : (
                    <Image
                      src={tab.icon}
                      alt={tab.name}
                      width={35}
                      height={35}
                    />
                  )}
                </div>
                {index < 4 ? (
                  <span
                    className="sr-only w-auto h-auto right-[80px]"
                    style={{ clip: "unset" }}
                  >
                    <span
                      className="text-accent text-right text-[20px] flex text-wrap font-bold leading-tight uppercase"
                      style={{ width: tab.width }}
                    >
                      {tab?.name}
                    </span>
                  </span>
                ) : (
                  <span
                    className="sr-only w-auto h-auto left-[80px]"
                    style={{ clip: "unset" }}
                  >
                    <span
                      className="text-accent text-left text-[20px] flex text-wrap font-bold leading-tight uppercase"
                      style={{ width: tab.width }}
                    >
                      {tab?.name}
                    </span>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ServiceTabs;
