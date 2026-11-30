import React from "react";
import Modal from "react-modal";
import YouTube, { type YouTubeProps } from "react-youtube";
import { X } from "lucide-react";

Modal.setAppElement("#root");

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  trailerKey: string | null;
  movieTitle: string;
  isLoading?: boolean;
}

const TrailerModal: React.FC<TrailerModalProps> = ({
  isOpen,
  onClose,
  trailerKey,
  movieTitle,
  isLoading = false,
}) => {
  const opts: YouTubeProps["opts"] = {
    width: "100%",
    height: "100%",
    playerVars: {
      autoplay: 1,
      modestbranding: 1,
      rel: 0,
    },
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Movie Trailer"
      className="relative w-full max-w-4xl mx-4 bg-woodsmoke rounded-xl overflow-hidden shadow-2xl border border-zinc-800 outline-none"
      overlayClassName="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800">
        <h3 className="text-concrete font-semibold text-lg truncate pr-4">
          {movieTitle} — <span className="text-buttercup">Trailer</span>
        </h3>
        <button
          onClick={onClose}
          className="text-waterloo hover:text-concrete p-1.5 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative aspect-video w-full bg-black">
        {isLoading ? (
          <div className="w-full h-full flex items-center justify-center text-waterloo">
            Loading trailer...
          </div>
        ) : trailerKey ? (
          <YouTube
            videoId={trailerKey}
            opts={opts}
            className="w-full h-full"
            iframeClassName="w-full h-full"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-waterloo">
            No trailer available for this movie.
          </div>
        )}
      </div>
    </Modal>
  );
};

export default TrailerModal;
