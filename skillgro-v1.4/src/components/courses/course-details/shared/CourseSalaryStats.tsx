import type { SalaryStats } from "@/data/inner-data/salary-stats";

const lpa = (n: number) => n.toFixed(1).replace(/\.0$/, "");

/**
 * Salary Statistics tab. One bar group per job role, all on the same ₹ scale.
 * Each bar runs to the top of the band's range; the yellow end shows the range itself.
 */
const CourseSalaryStats = ({ stats }: { stats: SalaryStats }) => {
   const max = Math.max(...stats.roles.flatMap((r) => r.bands.map((band) => band.high)));
   const scaleMax = Math.ceil(max / 2) * 2;

   return (
      <div className="course-salary">
         <h3 className="title">Salary growth by experience</h3>
         <p>
            Yearly salaries in India for the jobs this course prepares you for, in ₹ lakh per year (LPA).
            Ranges as reported by employees on {stats.source}.
         </p>
         <ul className="course-salary__legend list-wrap" aria-hidden="true">
            <li><span className="course-salary__key" />Lower end of the range</li>
            <li><span className="course-salary__key course-salary__key--range" />Range (lower to upper)</li>
         </ul>

         {stats.roles.map((role) => (
            <figure key={role.role} className="course-salary__role">
               <figcaption className="course-salary__role-head">
                  <h4>{role.role}</h4>
                  {role.mumbai && (
                     <span>Mumbai: ₹{lpa(role.mumbai[0])}–{lpa(role.mumbai[1])} LPA</span>
                  )}
               </figcaption>
               <ul className="course-salary__bars list-wrap">
                  {role.bands.map((band) => {
                     const text = `₹${lpa(band.low)}–${lpa(band.high)} LPA`;
                     return (
                        <li key={band.label} className="course-salary__row" title={`${role.role}, ${band.label}: ${text}`}>
                           <span className="course-salary__band">{band.label}</span>
                           <span className="course-salary__track" aria-hidden="true">
                              <span className="course-salary__bar" style={{ width: `${(band.high / scaleMax) * 100}%` }}>
                                 <span
                                    className="course-salary__range"
                                    style={{ width: `${((band.high - band.low) / band.high) * 100}%` }}
                                 />
                              </span>
                           </span>
                           <span className="course-salary__value">{text}</span>
                        </li>
                     );
                  })}
               </ul>
            </figure>
         ))}

         <p className="course-salary__source">
            Source:{" "}
            {stats.roles.map((role, i) => (
               <span key={role.role}>
                  {i > 0 && ", "}
                  <a href={role.url} target="_blank" rel="noopener noreferrer nofollow">{role.role}</a>
               </span>
            ))}{" "}
            on {stats.source}, {stats.updated}. Actual pay depends on the company, city and your skills.
         </p>
      </div>
   );
};

export default CourseSalaryStats;
