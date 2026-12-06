import { useRef, useState, type CSSProperties, type TouchEvent } from "react";
import {
  BEACH_CONDO_BOARD_HOTSPOTS,
  BEACH_CONDO_SCHEDULE_HOTSPOTS,
  type PhotoHotspot,
} from "./beach-condo-links";
import "./selected-work.css";

const images = "images/selected/";

const t = {
  furniture: "Furniture and lighting",
  furnitureDescription: "Original furniture and lighting concepts developed from my hand sketches, visualized as standalone objects and placed in concept interiors.",
  portfolio: "Download the Home Decor selection (PDF)",
  lamp: "Lace Shade Table Lamp",
  lampDescription: "A bronze-toned base and a lace shade that casts a soft pattern of light. I developed the design from a hand sketch and explored it as a standalone object and in a living room.",
  lampHero: "Lace shade table lamp on a wooden console in a living room",
  lampObject: "Standalone visualization",
  lampSketch: "Original lamp sketch",
  table: "Floral Inlay Dining Table",
  tableDescription: "A sculptural stone-finish table with a floral motif across the base. The dining room scene shows how the table anchors the space.",
  tableHero: "Stone-finish dining table with a floral inlay in a sunlit dining room",
  tableDetail: "Material and floral motif study",
  tableSketch: "Hand sketch of the table with a floral panel",
  tableObject: "Standalone table visualization from two angles",
  standalone: "Standalone visualization",
  wardrobe: "Quiet Gallery Wardrobe",
  wardrobeDescription: "A built-in wardrobe concept for a furniture manufacturer preparing to exhibit in Milan. The brief called for a wardrobe in the style of Poliform. I paired matte graphite fronts with softly lit bronze-glass display bays and developed the layouts, material palette and hardware details.",
  wardrobeFront: "Matte graphite wardrobe doors with two lit display bays",
  wardrobeGlazedWall: "Wardrobe wall with glazed hanging and storage sections",
  wardrobeRoom: "Two wardrobe walls with a central display island",
  wardrobeLayout: "Functional layout for both wardrobe walls",
  wardrobeMaterials: "Material and finish palette",
  wardrobeView: "View PDF",
  wardrobeDownload: "Download PDF",
  concept: "AI-assisted visualization",
  sketch: "Original hand sketch",
  interiors: "Interiors & FF&E",
  beachCondo: "Beach Condo — Laguna Beach, CA",
  beachCondoDescription: "A coastal modern living room refresh for a 13′ × 14′ guest-ready condo, pairing a scaled 2D space plan and FF&E concept board with verified U.S. retail SKUs, dimensions, and a $6,358.55 budget within a $7,000 target.",
  beachCondoMeta: "13′ × 14′ (182 sq ft) · 21 specified items · $6,358.55 FF&E estimate",
  beachCondoOverview: "Before & after concept overview",
  beachCondoPlan: "Scaled 2D space plan (13′ × 14′)",
  beachCondoBoard: "FF&E concept board",
  beachCondoSchedule: "FF&E schedule & budget summary",
  viewPdf: "View full case study (PDF)",
  downloadPdf: "Download PDF",
  apartment: "Kyiv Rental Apartment",
  apartmentDescription: "I prepared this Kyiv apartment for rental in 2019 by refreshing the existing furniture with textiles, lighting and decor. I had designed the kitchen during an earlier renovation. These are archival photos of the actual apartment.",
  rentalResult: "Rented on the second viewing at 20% above market rent.",
  before: "Before styling",
  cleared: "Cleared room before staging",
  after: "Ready for rental",
  kitchen: "Completed kitchen",
  kitchenDrawing: "Kitchen cabinet drawing with dimensions",
  diningNook: "Dining nook set for two",
  decorDetail: "Candle and framed artwork",
  candlelight: "Candlelight detail",
  enlarge: "Enlarge image",
  viewer: "Image preview",
  close: "Close image",
  previous: "Previous image",
  next: "Next image",
  hotspotHint: "Click any item or supplier link to open product page ↗",
  videos: "Room makeover videos",
  videosDescription: "Two short videos show different ways to refresh the same bedroom. Both use AI-assisted concept images to illustrate the proposed changes.",
  olive: "Warm Olive Bedroom",
  oliveDescription: "Olive walls, walnut tones and layered lighting set a new direction while retaining key pieces.",
  budget: "Low Budget Bedroom Refresh",
  budgetDescription: "A lighter refresh that keeps the wallpaper and most of the furniture.",
  videoFallback: "Open video",
} as const;

type Photo = {
  file: string;
  alt: string;
  caption?: string;
  dimensions?: { width: number; height: number };
  hotspots?: readonly PhotoHotspot[];
};
type GalleryPosition = { photos: readonly Photo[]; index: number };

function GalleryPhoto({ photo, url, buttonLabel, onOpen, className }: {
  photo: Photo;
  url: string;
  buttonLabel: string;
  onOpen: (button: HTMLButtonElement) => void;
  className?: string;
}) {
  return (
    <figure className={className}>
      <button
        className="gallery-photo-button"
        type="button"
        aria-label={`${buttonLabel} — ${photo.alt}`}
        aria-haspopup="dialog"
        onClick={(event) => onOpen(event.currentTarget)}
      >
        <img
          src={url}
          alt={photo.alt}
          width={photo.dimensions?.width}
          height={photo.dimensions?.height}
          loading="lazy"
        />
        <span className="gallery-photo-icon" aria-hidden="true" />
      </button>
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}

export function SelectedWork({ asset }: {
  asset: (path: string) => string;
}) {
  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [position, setPosition] = useState<GalleryPosition | null>(null);
  const selectedPhoto = position?.photos[position.index];
  const hasMultiplePhotos = (position?.photos.length ?? 0) > 1;
  const photoUrl = (photo: Photo) => asset(`${images}${photo.file}.webp`);

  function openPhoto(photos: readonly Photo[], index: number, button: HTMLButtonElement) {
    opener.current = button;
    setPosition({ photos, index });
    viewer.current?.showModal();
  }

  function resetViewer() {
    setPosition(null);
    touchStart.current = null;
    opener.current?.focus({ preventScroll: true });
  }

  function changePhoto(direction: -1 | 1) {
    setPosition((current) => {
      if (!current) return null;
      const count = current.photos.length;
      return { ...current, index: (current.index + direction + count) % count };
    });
  }

  function startSwipe(event: TouchEvent<HTMLImageElement>) {
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function endSwipe(event: TouchEvent<HTMLImageElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const end = event.changedTouches[0];
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      changePhoto(dx < 0 ? 1 : -1);
    }
  }

  function renderPhoto(photos: readonly Photo[], index: number, className?: string) {
    const photo = photos[index];
    return (
      <GalleryPhoto
        key={photo.file}
        className={className}
        photo={photo}
        url={photoUrl(photo)}
        buttonLabel={t.enlarge}
        onOpen={(button) => openPhoto(photos, index, button)}
      />
    );
  }

  const objects: {
    id: string;
    title: string;
    description: string;
    main: Photo;
    details: Photo[];
    pdf?: string;
  }[] = [
    {
      id: "lamp", title: t.lamp, description: t.lampDescription,
      main: { file: "table-lamp-room", alt: t.lampHero, caption: t.concept },
      details: [
        { file: "table-lamp-sketch", alt: t.lampSketch, caption: t.sketch },
        { file: "table-lamp-object", alt: t.lampObject, caption: t.lampObject },
      ],
    },
    {
      id: "dining-table", title: t.table, description: t.tableDescription,
      main: { file: "floral-dining-table", alt: t.tableHero, caption: t.concept },
      details: [
        { file: "floral-table-sketch", alt: t.tableSketch, caption: t.sketch },
        { file: "floral-table-object", alt: t.tableObject, caption: t.standalone },
        { file: "floral-table-detail", alt: t.tableDetail, caption: t.tableDetail },
      ],
    },
  ];
  const wardrobeProject = {
    id: "wardrobe",
    title: t.wardrobe,
    description: t.wardrobeDescription,
    main: { file: "quiet-gallery-front", alt: t.wardrobeFront, caption: t.concept } as Photo,
    details: [
      { file: "quiet-gallery-glazed-wall", alt: t.wardrobeGlazedWall, caption: t.wardrobeGlazedWall },
      { file: "quiet-gallery-room", alt: t.wardrobeRoom, caption: t.wardrobeRoom },
      { file: "quiet-gallery-layout-en", alt: t.wardrobeLayout, caption: t.wardrobeLayout },
      { file: "quiet-gallery-materials-en", alt: t.wardrobeMaterials, caption: t.wardrobeMaterials },
    ] as Photo[],
    pdf: "files/olena-hryhorieva-quiet-gallery-wardrobe-en.pdf",
  };
  const wardrobePhotos = [wardrobeProject.main, ...wardrobeProject.details];
  const beachCondoPages: Photo[] = [
    { file: "beach-condo-overview", alt: t.beachCondoOverview, caption: t.beachCondoOverview, dimensions: { width: 1684, height: 1191 } },
    { file: "beach-condo-plan", alt: t.beachCondoPlan, caption: t.beachCondoPlan, dimensions: { width: 1684, height: 1191 } },
    {
      file: "beach-condo-board",
      alt: t.beachCondoBoard,
      caption: t.beachCondoBoard,
      dimensions: { width: 1684, height: 1191 },
      hotspots: BEACH_CONDO_BOARD_HOTSPOTS,
    },
    {
      file: "beach-condo-schedule",
      alt: t.beachCondoSchedule,
      caption: t.beachCondoSchedule,
      dimensions: { width: 1684, height: 1191 },
      hotspots: BEACH_CONDO_SCHEDULE_HOTSPOTS,
    },
  ];
  const rooms: Photo[] = [
    { file: "berezniaky-before", alt: t.before, caption: t.before },
    { file: "berezniaky-cleared", alt: t.cleared, caption: t.cleared },
    { file: "berezniaky-after", alt: t.after, caption: t.after },
  ];
  const roomDetails: Photo[] = [
    { file: "berezniaky-kitchen", alt: t.kitchen, caption: t.kitchen },
    { file: "berezniaky-kitchen-drawing", alt: t.kitchenDrawing, caption: t.kitchenDrawing },
    { file: "berezniaky-dining-nook", alt: t.diningNook, caption: t.diningNook },
    { file: "berezniaky-decor-detail", alt: t.decorDetail, caption: t.decorDetail },
    { file: "berezniaky-candlelight", alt: t.candlelight, caption: t.candlelight },
  ];
  const apartmentPhotos = [...rooms, ...roomDetails];
  const videos = [
    { file: "warm-olive-interior", title: t.olive, description: t.oliveDescription },
    { file: "low-budget-interior", title: t.budget, description: t.budgetDescription },
  ];

  return (
    <>
      <section className="selected-work section-shell" id="interiors" aria-labelledby="interiors-title">
        <div className="selected-work-heading">
          <h2 id="interiors-title">{t.interiors}</h2>
        </div>
        <article className="room-case" id="beach-condo">
          <h3>{t.beachCondo}</h3>
          <p>{t.beachCondoDescription}</p>
          <p className="room-result">{t.beachCondoMeta}</p>
          <div className="object-pdf-links">
            <a className="small-link" href={asset("files/olena-hryhorieva-beach-condo-case-study.pdf")} target="_blank" rel="noreferrer">
              {t.viewPdf} <span aria-hidden="true">↗</span>
            </a>
            <a className="small-link" href={asset("files/olena-hryhorieva-beach-condo-case-study.pdf")} download>
              {t.downloadPdf} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="case-study-grid">
            {beachCondoPages.map((_, index) => renderPhoto(beachCondoPages, index))}
          </div>
        </article>
        <article className="room-case" id="wardrobe">
          {renderPhoto(wardrobePhotos, 0, "object-cover")}
          <div className="object-copy">
            <h3>{wardrobeProject.title}</h3>
            <p>{wardrobeProject.description}</p>
            <div className="object-pdf-links">
              <a className="small-link" href={asset(wardrobeProject.pdf)} target="_blank" rel="noreferrer">
                {t.wardrobeView} <span aria-hidden="true">↗</span>
              </a>
              <a className="small-link" href={asset(wardrobeProject.pdf)} download>
                {t.wardrobeDownload} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="object-details">
            {wardrobeProject.details.map((_, index) => renderPhoto(wardrobePhotos, index + 1))}
          </div>
        </article>
        <article className="room-case" id="berezniaky">
          <h3>{t.apartment}</h3>
          <p>{t.apartmentDescription}</p>
          <p className="room-result">{t.rentalResult}</p>
          <div className="room-gallery">
            {rooms.map((_, index) => renderPhoto(apartmentPhotos, index))}
          </div>
          <div className="room-detail-gallery">
            {roomDetails.map((_, index) => renderPhoto(apartmentPhotos, rooms.length + index))}
          </div>
        </article>
      </section>

      <section className="selected-work section-shell" id="home-decor" aria-labelledby="home-decor-title">
        <div className="selected-work-heading">
          <div className="selected-work-title-group">
            <h2 id="home-decor-title">{t.furniture}</h2>
            <p>{t.furnitureDescription}</p>
          </div>
          <a className="small-link" href={asset("files/olena-hryhorieva-home-decor-selection.pdf")} download>
            {t.portfolio} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="object-gallery">
          {objects.map((project) => {
            const photos = [project.main, ...project.details];
            return (
              <article className="object-card" key={project.id} id={project.id}>
                {renderPhoto(photos, 0, "object-cover")}
                <div className="object-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.pdf && (
                    <div className="object-pdf-links">
                      <a className="small-link" href={asset(project.pdf)} target="_blank" rel="noreferrer">
                        {t.wardrobeView} <span aria-hidden="true">↗</span>
                      </a>
                      <a className="small-link" href={asset(project.pdf)} download>
                        {t.wardrobeDownload} <span aria-hidden="true">↓</span>
                      </a>
                    </div>
                  )}
                </div>
                <div className="object-details">
                  {project.details.map((_, index) => renderPhoto(photos, index + 1))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="selected-work section-shell" id="makeover-videos" aria-labelledby="makeover-videos-title">
        <div className="selected-work-heading">
          <div className="selected-work-title-group">
            <h2 id="makeover-videos-title">{t.videos}</h2>
            <p>{t.videosDescription}</p>
          </div>
        </div>
        <div className="video-gallery">
          {videos.map((clip) => (
            <article className="video-card" key={clip.file}>
              {/* eslint-disable-next-line jsx-a11y/media-has-caption -- Both videos have burned-in English captions. */}
              <video
                aria-label={clip.title}
                controls
                playsInline
                preload="none"
                poster={asset(`${images}${clip.file}-cover.webp`)}
              >
                <source src={asset(`videos/${clip.file}.mp4`)} type="video/mp4" />
                <a href={asset(`videos/${clip.file}.mp4`)}>{t.videoFallback}</a>
              </video>
              <h4>{clip.title}</h4>
              <p>{clip.description}</p>
            </article>
          ))}
        </div>
      </section>

      <dialog
        ref={viewer}
        className={hasMultiplePhotos ? "image-viewer" : "image-viewer image-viewer-single"}
        aria-label={t.viewer}
        onClose={resetViewer}
        onKeyDown={(event) => {
          if (hasMultiplePhotos && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            event.preventDefault();
            changePhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="image-viewer-controls">
          <button className="image-viewer-button" type="button" aria-label={t.close} onClick={() => viewer.current?.close()}>×</button>
        </div>
        {position && selectedPhoto && (
          <figure>
            <div className="image-viewer-stage">
              {hasMultiplePhotos && (
                <button className="image-viewer-button image-viewer-previous" type="button" aria-label={t.previous} onClick={() => changePhoto(-1)}>←</button>
              )}
              {selectedPhoto.hotspots?.length && selectedPhoto.dimensions ? (
                <div
                  className="image-viewer-media"
                  style={{ "--media-ratio": `${selectedPhoto.dimensions.width} / ${selectedPhoto.dimensions.height}` } as CSSProperties}
                >
                  <img
                    src={photoUrl(selectedPhoto)}
                    alt={selectedPhoto.alt}
                    width={selectedPhoto.dimensions.width}
                    height={selectedPhoto.dimensions.height}
                    draggable={false}
                    onTouchStart={hasMultiplePhotos ? startSwipe : undefined}
                    onTouchEnd={hasMultiplePhotos ? endSwipe : undefined}
                    onTouchCancel={() => { touchStart.current = null; }}
                  />
                  <div className="image-viewer-hotspots">
                    {selectedPhoto.hotspots.map((spot) => (
                      <a
                        key={`${spot.label}-${spot.top}-${spot.left}`}
                        className="image-viewer-hotspot"
                        href={spot.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${spot.label} in a new tab`}
                        title={`${spot.label} ↗`}
                        style={{
                          left: `${spot.left}%`,
                          top: `${spot.top}%`,
                          width: `${spot.width}%`,
                          height: `${spot.height}%`,
                        }}
                        onClick={(event) => event.stopPropagation()}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <img
                  src={photoUrl(selectedPhoto)}
                  alt={selectedPhoto.alt}
                  draggable={false}
                  onTouchStart={hasMultiplePhotos ? startSwipe : undefined}
                  onTouchEnd={hasMultiplePhotos ? endSwipe : undefined}
                  onTouchCancel={() => { touchStart.current = null; }}
                />
              )}
              {hasMultiplePhotos && (
                <button className="image-viewer-button image-viewer-next" type="button" aria-label={t.next} onClick={() => changePhoto(1)}>→</button>
              )}
            </div>
            {(selectedPhoto.caption || hasMultiplePhotos || selectedPhoto.hotspots?.length) && (
              <figcaption className="image-viewer-caption" aria-live="polite">
                {selectedPhoto.caption}
                {selectedPhoto.hotspots?.length ? <small className="image-viewer-hint">{t.hotspotHint}</small> : null}
                {hasMultiplePhotos && <small>{position.index + 1} / {position.photos.length}</small>}
              </figcaption>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
}
