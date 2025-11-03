"use client";
import React from "react";
import { FreeMode, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";   
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";         

const items = [
  "BRANDING",
  "AGENCY",
  "INTERACTION",
  "DIGITAL SOLUTION",
  "ELEMENT",
  "STRATEGY",
  "CREATIVE",
  "INNOVATION",
];

const AboutTestimonial = () => {
  return (
    <section>
      {/* Top Black Line */}
      <div
        style={{
          background: "#000",
          color: "#fff",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <div className="marquee">
          <div className="track">
            {Array(40)
              .fill(items)
              .flat()
              .map((item, i) => (
                <span
                  key={i}
                  style={{
                    display: "inline-block",
                    padding: "20px 50px",
                    fontSize: "16px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                  }}
                >
                  {item}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* Bottom Neon Green Line */}
      <div
        style={{
          background: "#C6FF00",
          color: "#000",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <div className="marquee reverse">
          <div className="track">
            {Array(40)
              .fill(items)
              .flat()
              .map((item, i) => (
                <span
                  key={i}
                  style={{
                    display: "inline-block",
                    padding: "20px 50px",
                    fontSize: "16px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                  }}
                >
                  {item}
                </span>
              ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee {
          position: relative;
          width: 100%;
        }

        .track {
          display: inline-block;
          white-space: nowrap;
          animation: scroll-left 120s linear infinite;
        }

        .reverse .track {
          animation: scroll-right 120s linear infinite;
        }

        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};



export default AboutTestimonial;
