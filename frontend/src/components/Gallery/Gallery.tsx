import { useState } from "preact/hooks";
import { ChevronLeftIcon, ChevronRightIcon, ImageIcon } from "../Icons/Icons";
import "./Gallery.scss";
import { API_BASE_URL } from "../../api/client";

type GalleryProps = {
  images: string[];
  alt: string;
};

export function Gallery({ images, alt }: GalleryProps) {
  const [current, setCurrent] = useState(0);

  const showPrev = () => setCurrent((index) => (index - 1 + images.length) % images.length);
  const showNext = () => setCurrent((index) => (index + 1) % images.length);

  return (
    <div class="gallery">
      <div class="gallery__main">
        {images[current] ? (
          <img class="gallery__img" src={`${API_BASE_URL}${images[current]}`} alt={alt} />
        ) : (
          <ImageIcon class="gallery__placeholder" size={48} />
        )}

        <button
          class="gallery__arrow gallery__arrow--prev"
          type="button"
          aria-label="Предыдущее фото"
          onClick={showPrev}
        >
          <ChevronLeftIcon size={14} />
        </button>

        <button
          class="gallery__arrow gallery__arrow--next"
          type="button"
          aria-label="Следующее фото"
          onClick={showNext}
        >
          <ChevronRightIcon size={14} />
        </button>
      </div>

      <div class="gallery__thumbs">
        {images.map((src, index) => (
          <button
            key={index}
            type="button"
            class={`gallery__thumb ${index === current ? "gallery__thumb--active" : ""}`}
            aria-label={`Фото ${index + 1}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
          >
            {src && <img class="gallery__thumb-img" src={`${API_BASE_URL}${src}`} alt="" />}
          </button>
        ))}
      </div>
    </div>
  );
}
