"use client"
import { useState } from "react"
import LeadPopupShell from "@/components/common/popups/LeadPopupShell"
import LeadForm, { type LeadFormData } from "@/components/common/popups/LeadForm"
import { markLeadSubmitted } from "@/components/common/popups/leadState"
import { findBrochureCourse, GENERAL_BROCHURE, type BrochureCourse } from "@/data/brochure-courses"

interface BrochurePopupProps {
  isOpen: boolean
  onClose: () => void
  /** Preselects this course in the dropdown (must match a title in brochure-courses). */
  defaultCourse?: string
}

const IMAGE = { src: "/images/popups/brochure-popup.webp", alt: "Adsshala trending courses: Data Science, Full Stack and App Development", width: 800, height: 1000 }

function startDownload(course: BrochureCourse) {
  const link = document.createElement("a")
  link.href = course.pdf
  link.download = course.downloadName
  document.body.appendChild(link)
  link.click()
  link.remove()
}

const BrochurePopupInner = ({ onClose, defaultCourse }: { onClose: () => void; defaultCourse?: string }) => {
  const [submitting, setSubmitting] = useState(false)
  const [downloaded, setDownloaded] = useState<BrochureCourse | null>(null)

  const onSubmit = async (data: LeadFormData) => {
    setSubmitting(true)
    try {
      const response = await fetch("/api/brochure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: data.name.trim(),
          userphone: data.phone,
          useremail: data.email.trim(),
          course: data.course,
        }),
      })
      if (response.ok) markLeadSubmitted()
    } catch (err) {
      console.error("[Brochure] submit failed", err)
    }
    // The visitor gets the brochure even if saving the lead failed.
    const course = findBrochureCourse(data.course) ?? { title: data.course, pdf: GENERAL_BROCHURE, downloadName: "Adsshala-Brochure.pdf" }
    startDownload(course)
    setDownloaded(course)
    setSubmitting(false)
  }

  return (
    <LeadPopupShell onClose={onClose} image={IMAGE} titleId="brochure-popup-title">
      {downloaded ? (
        <div className="lead-popup__done">
          <span className="lead-popup__done-icon"><i className="fas fa-check" aria-hidden="true"></i></span>
          <h3 id="brochure-popup-title" className="lead-popup__title">Your download has started</h3>
          <p className="lead-popup__text">
            {downloaded.title} brochure. Didn&apos;t start?{" "}
            <a href={downloaded.pdf} download={downloaded.downloadName}>Download it here</a>.
          </p>
          <button type="button" onClick={onClose} className="btn btn-two">Close</button>
        </div>
      ) : (
        <>
          <p className="lead-popup__eyebrow">Free brochure</p>
          <h3 id="brochure-popup-title" className="lead-popup__title">Download Brochure</h3>
          <p className="lead-popup__text">Curriculum, duration and career outcomes.</p>
          <LeadForm
            idPrefix="brochure"
            defaultCourse={defaultCourse && findBrochureCourse(defaultCourse) ? defaultCourse : undefined}
            submitLabel="Download Brochure"
            submitting={submitting}
            onSubmit={onSubmit}
          />
        </>
      )}
    </LeadPopupShell>
  )
}

const BrochurePopup = ({ isOpen, onClose, defaultCourse }: BrochurePopupProps) => {
  if (!isOpen) return null
  return <BrochurePopupInner onClose={onClose} defaultCourse={defaultCourse} />
}

export default BrochurePopup
