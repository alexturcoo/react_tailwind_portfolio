import { useRef } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiMaximize2, FiX } from "react-icons/fi";

export function FigurePreview({ image, original = image.src, title, alt, caption = false }) {
  const dialog = useRef(null);

  // Keep a normal image link for new tabs and browsers without dialog support.
  function openPreview(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    dialog.current.showModal();
  }

  return (
    <>
      <a
        href={original}
        className={caption ? "research-preview" : "project-image-link"}
        aria-label={`Enlarge figure for ${title}`}
        onClick={openPreview}
      >
        <Image
          src={image}
          alt={alt}
          sizes="(max-width: 760px) calc(100vw - 40px), 550px"
        />
        <span>{caption && title}<FiMaximize2 aria-hidden="true" /></span>
      </a>
      <dialog
        ref={dialog}
        className="figure-dialog"
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        <div className="figure-dialog-header">
          <p>{title}</p>
          <button type="button" aria-label="Close figure" onClick={() => dialog.current.close()}>
            <FiX aria-hidden="true" />
          </button>
        </div>
        <a className="figure-dialog-link" href={original} target="_blank" rel="noreferrer">
          <Image src={image} alt={alt} sizes="100vw" />
          <span className="text-link">Open full size <FiArrowUpRight aria-hidden="true" /></span>
        </a>
      </dialog>
    </>
  );
}
