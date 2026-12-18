import Image from "next/image";
import "./hero-certifications.css";
import { ACCREDITATIONS, SHOW_ACCREDITATIONS } from "@/config/accreditation";

const HeroCertifications = () => !SHOW_ACCREDITATIONS ? null : (
   <div className="hero-certs">
      <span className="hero-certs__label">Accredited &amp; recognised by</span>
      <div className="hero-certs__list">
         {ACCREDITATIONS.map((c) => (
            <div className="hero-certs__item" key={c.src}>
               <Image src={c.src} alt={c.alt} width={70} height={70} />
            </div>
         ))}
      </div>
   </div>
);

export default HeroCertifications;
