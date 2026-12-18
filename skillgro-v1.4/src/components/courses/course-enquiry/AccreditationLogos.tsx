import React from "react";
import Image from "next/image";
import "./accreditation-logos.css";
import { ACCREDITATIONS, SHOW_ACCREDITATIONS } from "@/config/accreditation";

export default function AccreditationLogos() {
  if (!SHOW_ACCREDITATIONS) return null;
  return (
    <section className="accred__section">
      <div className="accred__wrapper">
        <div className="section__title text-center mb-40">
          <span className="sub-title">Accredited &amp; Recognised By</span>
          <h2 className="title">Our Certifications Are Backed By Industry Leaders</h2>
        </div>

        <div className="accred__grid">
          {ACCREDITATIONS.map((logo) => (
            <div className="accred__card" key={logo.src}>
              <div className="accred__logo-wrap">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={160}
                  height={90}
                  style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "72px", objectFit: "contain" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
