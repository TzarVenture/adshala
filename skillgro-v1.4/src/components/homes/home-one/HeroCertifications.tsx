import Image from "next/image";
import "./hero-certifications.css";
import { SHOW_ACCREDITATIONS } from "@/config/accreditation";

// Same accreditation logos as the course page hero.
const CERTIFICATES = [
   { src: "/certificate1.png", alt: "MSME, Government of India" },
   { src: "/certificate2.png", alt: "Directorate of Skill Development" },
   { src: "/certificate3.png", alt: "Skill India" },
   { src: "/certificate4.png", alt: "NSDC" },
   { src: "/certificate5.png", alt: "ISO 21001:2018 certified" },
   { src: "/certificate6.png", alt: "TSN certification" },
];

const HeroCertifications = () => !SHOW_ACCREDITATIONS ? null : (
   <div className="hero-certs">
      <span className="hero-certs__label">Accredited &amp; recognised by</span>
      <div className="hero-certs__list">
         {CERTIFICATES.map((c) => (
            <div className="hero-certs__item" key={c.src}>
               <Image src={c.src} alt={c.alt} width={70} height={70} />
            </div>
         ))}
      </div>
   </div>
);

export default HeroCertifications;
