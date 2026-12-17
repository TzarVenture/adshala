"use client";
import React from "react";
import { Modal } from "react-responsive-modal";
import "@/styles/popup-motion.css";
import ReactPlayer from "react-player";

interface VideoPopupProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string;
}

const VideoPopup: React.FC<VideoPopupProps> = ({ isOpen, onClose, videoId }) => {
  return (
    <Modal open={isOpen} onClose={onClose} center animationDuration={450} classNames={{ modal: "video-modal", modalAnimationIn: "ads-popup-in", modalAnimationOut: "ads-popup-out" }}>
      <div style={{ width: "100%", height: "100%", aspectRatio: "16/9" }}>
        <ReactPlayer
          src={`https://www.youtube.com/watch?v=${videoId}`}
          playing
          controls
          muted
          width="100%"
          height="100%"
          onError={(e) => {
            console.error("Error playing video:", e);
          }}
        />
      </div>
    </Modal>
  );
};

export default VideoPopup;
