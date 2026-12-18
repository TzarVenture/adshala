"use client";
import React from "react";
import { Modal } from "react-responsive-modal";
import "@/styles/popup-motion.css";
import ReactPlayer from "react-player";
import { EnquiryFormContainer } from "@/components/homes/home-one/EnquiryForm";
interface VideoPopupProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string;
  /** Which button opened the form, saved with the lead. */
  source?: string;
}

const VideoPopup: React.FC<VideoPopupProps> = ({
  isOpen,
  onClose,
  videoId,
  source = "Enquire popup",
}) => {
  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      center
      animationDuration={450}
      classNames={{ modal: "video-modal", modalAnimationIn: "ads-popup-in", modalAnimationOut: "ads-popup-out" }}
      styles={{
        modal: {
          padding: "0px",
          width: "fit-content",
          maxWidth: "fit-content",
          display: "inline-block",
          // background: "#f7f7fa",
          borderRadius: "16px"
        },
        closeButton: {
          top: "12px",
          right: "12px",
          padding: "4px",
          color: "white"
        },
      }}
    >
      <EnquiryFormContainer source={source} />
    </Modal>
  );
};

export default VideoPopup;
