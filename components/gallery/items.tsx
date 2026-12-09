import { MouseEvent, useRef, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';

export function GalleryItems({ images }: { images: { src: string; alt: string }[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const carouselDialog = useRef<HTMLDialogElement>(null);

  const onClickImage = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const index = parseInt(e.currentTarget.dataset.index ?? '0');
    setSelectedIndex(index);
    setTimeout(() => carouselDialog.current?.showModal(), 500);
  };
  const onClickCloseCarouselDialog = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    carouselDialog.current?.close();
  };

  return (
    <>
      <div className="row">
        {images.map((image, index) => {
          return (
            <article key={index} className="6u 12u$(xsmall) work-item">
              <a
                className="image fit thumb"
                href={image.src}
                data-index={index}
                onClick={onClickImage}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={350}
                  height={350}
                  style={{ maxWidth: 350, height: 'auto' }}
                  loading="lazy"
                />
              </a>
            </article>
          );
        })}
      </div>
      <dialog
        ref={carouselDialog}
        style={{ width: '100vw', height: '100vh', backgroundColor: 'rgba(40, 67, 85, 0.8)' }}
      >
        <span
          onClick={onClickCloseCarouselDialog}
          style={{ display: 'flex', justifyContent: 'end', marginBottom: 20, cursor: 'pointer' }}
        >
          <i className="fa fa-close fa-2x"></i>
        </span>
        <Carousel
          showArrows={true}
          showStatus={false}
          infiniteLoop={true}
          showThumbs={false}
          swipeable={true}
          emulateTouch={true}
          selectedItem={selectedIndex}
        >
          {images.map((image, index) => {
            return (
              <div key={index} style={{ position: 'relative', width: '100%', height: '80vh' }}>
                <img
                  src={image.src}
                  alt={image.alt}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain'
                  }}
                  loading="lazy"
                />
              </div>
            );
          })}
        </Carousel>
      </dialog>
    </>
  );
}
