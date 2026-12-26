import { useEffect, useRef, useState } from 'react'

import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Download,
  Maximize2,
  X,
} from 'lucide-react'

import { certificateData } from '../../data/certificateData'

// ======================================================
// PDF PREVIEW
// ======================================================

interface PDFPreviewProps {
  file: string
  title: string
}

function PDFPreview({ file, title }: PDFPreviewProps) {
  return (
    <div
      className="
        relative
        aspect-[1.414/1]
        w-full
        overflow-hidden
        bg-white
      "
    >
      <iframe
        src={`${file}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
        title={title}
        loading="lazy"
        tabIndex={-1}
        className="
          pointer-events-none
          absolute inset-0
          h-full w-full
          border-0
        "
      />
    </div>
  )
}

// ======================================================
// CERTIFICATE CAROUSEL
// ======================================================

function CertificateCarousel() {

  const [activeIndex, setActiveIndex] = useState(0)

  const [previewOpen, setPreviewOpen] = useState(false)

  const carouselRef = useRef<HTMLDivElement>(null)

  const dialogRef = useRef<HTMLDialogElement>(null)

  const scrollTimer =
    useRef<number | undefined>(undefined)

  const total = certificateData.length

  const activeCertificate = certificateData[activeIndex]

  // ====================================================
  // DUPLICATE EDGE CERTIFICATES
  // ====================================================

  const slides = [
    certificateData[total - 1],
    ...certificateData,
    certificateData[0],
  ]

  // ====================================================
  // SCROLL TO CERTIFICATE
  // ====================================================

  const scrollToSlide = (
    index: number,
    smooth = true,
  ) => {

    const container = carouselRef.current

    if (!container) return

    const slide =
      container.children[index] as HTMLElement

    if (!slide) return

    const position =
      slide.offsetLeft -
      (container.clientWidth - slide.offsetWidth) / 2

    container.scrollTo({
      left: position,
      behavior: smooth ? 'smooth' : 'instant',
    })
  }

  // ====================================================
  // INITIAL POSITION
  // ====================================================

  useEffect(() => {

    scrollToSlide(1, false)

    return () => {
      window.clearTimeout(scrollTimer.current)
    }

  }, [])

  // ====================================================
  // RESPONSIVE POSITIONING
  // ====================================================

  useEffect(() => {

    const handleResize = () => {
      scrollToSlide(activeIndex + 1, false)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }

  }, [activeIndex])

  // ====================================================
  // HANDLE HORIZONTAL SCROLLING
  // ====================================================

  const handleScroll = () => {

    const container = carouselRef.current

    if (!container || total === 0) return

    const center =
      container.scrollLeft + container.clientWidth / 2

    let nearestIndex = 0
    let shortestDistance = Infinity

    Array.from(container.children).forEach(
      (element, index) => {

        const slide = element as HTMLElement

        const slideCenter =
          slide.offsetLeft + slide.offsetWidth / 2

        const distance = Math.abs(center - slideCenter)

        if (distance < shortestDistance) {
          shortestDistance = distance
          nearestIndex = index
        }

      },
    )

    const realIndex =
      (nearestIndex - 1 + total) % total

    setActiveIndex(realIndex)

    window.clearTimeout(scrollTimer.current)

    scrollTimer.current = window.setTimeout(() => {

      if (nearestIndex === 0) {
        scrollToSlide(total, false)
      }

      if (nearestIndex === total + 1) {
        scrollToSlide(1, false)
      }

    }, 180)
  }

  // ====================================================
  // NAVIGATION
  // ====================================================

  const previousCertificate = () => {
    scrollToSlide(activeIndex)
  }

  const nextCertificate = () => {
    scrollToSlide(activeIndex + 2)
  }

  // ====================================================
  // OPEN CERTIFICATE PREVIEW
  // ====================================================

  const openPreview = () => {
    setPreviewOpen(true)
    dialogRef.current?.showModal()
  }

  // ====================================================
  // CLOSE CERTIFICATE PREVIEW
  // ====================================================

  const closePreview = () => {
    dialogRef.current?.close()
    setPreviewOpen(false)
  }

  // ====================================================
  // EMPTY STATE
  // ====================================================

  if (!activeCertificate) {
    return null
  }

  // ====================================================
  // COMPONENT LAYOUT
  // ====================================================

  return (
    <section
      className="
        min-w-0
        border border-gray-300
        bg-white p-4
      "
    >

      {/* ==================================================
          CERTIFICATE HEADER
      ================================================== */}

      <div className="mb-5 flex items-center justify-between">

        <h2 className="text-sm font-semibold text-slate-800">
          Certifications
        </h2>

        <div className="flex items-center gap-3">

          {/* Certificate Counter */}

          <span className="text-xs text-gray-500">
            {activeIndex + 1} / {total}
          </span>

          {/* Previous Certificate */}

          <button
            type="button"
            onClick={previousCertificate}
            aria-label="Previous certificate"
            className="
              border border-gray-300
              bg-white p-2
              text-gray-600
              hover:bg-gray-100
            "
          >
            <ChevronLeft size={18} />
          </button>

          {/* Next Certificate */}

          <button
            type="button"
            onClick={nextCertificate}
            aria-label="Next certificate"
            className="
              border border-gray-300
              bg-white p-2
              text-gray-600
              hover:bg-gray-100
            "
          >
            <ChevronRight size={18} />
          </button>

        </div>

      </div>

      {/* ==================================================
          HORIZONTAL CERTIFICATE CAROUSEL
      ================================================== */}

      <div
        ref={carouselRef}
        onScroll={handleScroll}
        role="region"
        aria-label="Certificate carousel"
        className="
          certificate-carousel
          relative flex w-full
          items-center
          snap-x snap-mandatory
          overflow-x-auto
          py-4
        "
      >

        {slides.map((certificate, index) => {

          const realIndex =
            (index - 1 + total) % total

          const isActive =
            realIndex === activeIndex

          return (

            <div
              key={`${certificate.id}-${index}`}
              className="
                w-[78%]
                shrink-0
                snap-center
                px-2
                sm:w-[65%]
                lg:w-[54%]
              "
            >

              <div
                className={`
                  relative
                  w-full
                  overflow-hidden
                  border bg-white
                  ${
                    isActive
                      ? 'scale-100 border-gray-300 opacity-100 shadow-md'
                      : 'scale-90 border-gray-200 opacity-40 hover:opacity-75'
                  }
                `}
              >

                {/* PDF Certificate */}

                <PDFPreview
                  file={certificate.pdf}
                  title={certificate.title}
                />

                {/* Clickable Certificate Overlay */}

                <button
                  type="button"
                  aria-label={
                    isActive
                      ? `Open ${certificate.title}`
                      : `Select ${certificate.title}`
                  }
                  tabIndex={
                    index === 0 || index === total + 1
                      ? -1
                      : 0
                  }
                  onClick={() => {

                    if (isActive) {
                      openPreview()
                    } else {
                      scrollToSlide(index)
                    }

                  }}
                  className="
                    absolute inset-0
                    z-10 h-full w-full
                    cursor-pointer
                    bg-transparent
                    focus-visible:outline-2
                    focus-visible:outline-blue-500
                  "
                />

              </div>

            </div>

          )
        })}

      </div>

      {/* ==================================================
          CERTIFICATE INFORMATION
      ================================================== */}

      <div
        className="mt-4 text-center"
        aria-live="polite"
      >

        {/* Certificate Title */}

        <h3 className="text-base font-semibold text-slate-800">
          {activeCertificate.title}
        </h3>

        {/* Issuing Organization and Date */}

        <p className="mt-1 text-sm text-gray-500">
          {activeCertificate.issuer}
          {' · '}
          {activeCertificate.date}
        </p>

        {/* ==================================================
            CERTIFICATE ACTIONS
        ================================================== */}

        <div
          className="
            mt-4 flex flex-wrap
            items-center justify-center
            gap-5
          "
        >

          {/* View Certificate */}

          <button
            type="button"
            onClick={openPreview}
            className="
              flex items-center gap-2
              text-sm font-medium
              text-blue-600
              hover:underline
            "
          >
            <Maximize2 size={15} />
            View Certificate
          </button>

          {/* Verify Credential */}

          {activeCertificate.credentialUrl && (

            <a
              href={activeCertificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                text-sm font-medium
                text-blue-600
                hover:underline
              "
            >
              <ExternalLink size={15} />
              Verify Credential
            </a>

          )}

          {/* Download Certificate */}

          <a
            href={activeCertificate.pdf}
            download
            className="
              flex items-center gap-2
              text-sm font-medium
              text-blue-600
              hover:underline
            "
          >
            <Download size={15} />
            Download PDF
          </a>

        </div>

      </div>

      {/* ==================================================
          NAVIGATION DOTS
      ================================================== */}

      <div className="mt-5 mb-2 flex justify-center gap-2">

        {certificateData.map((certificate, index) => (

          <button
            type="button"
            key={certificate.id}
            onClick={() => scrollToSlide(index + 1)}
            aria-label={`View certificate ${index + 1}`}
            aria-current={
              activeIndex === index ? 'true' : undefined
            }
            className={`
              h-2.5 rounded-full
              ${
                activeIndex === index
                  ? 'w-6 bg-[#118DFF]'
                  : 'w-2.5 bg-gray-300 hover:bg-gray-400'
              }
            `}
          />

        ))}

      </div>

      {/* ==================================================
          FULL-SIZE CERTIFICATE PREVIEW
      ================================================== */}

      <dialog
        ref={dialogRef}
        onClose={() => setPreviewOpen(false)}
        aria-label="Certificate preview"
        className="
          fixed inset-0 m-auto
          max-h-[95vh]
          w-[95vw] max-w-5xl
          overflow-y-auto
          border border-gray-300
          bg-white p-5
          backdrop:bg-black/70
        "
      >

        {/* Preview Header */}

        <div className="mb-4 flex items-center justify-between gap-4">

          <div>

            <h3 className="text-base font-semibold text-slate-800">
              {activeCertificate.title}
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              {activeCertificate.issuer}
              {' · '}
              {activeCertificate.date}
            </p>

          </div>

          <button
            type="button"
            onClick={closePreview}
            aria-label="Close certificate"
            className="p-2 hover:bg-gray-100"
          >
            <X size={22} />
          </button>

        </div>

        {/* Full PDF Viewer */}

        {previewOpen && (

          <iframe
            src={activeCertificate.pdf}
            title={activeCertificate.title}
            className="
              h-[75vh]
              w-full
              border border-gray-200
            "
          />

        )}

        {/* Preview Actions */}

        <div className="mt-4 flex flex-wrap justify-end gap-4">

          <a
            href={activeCertificate.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center gap-2
              text-sm font-medium
              text-blue-600
              hover:underline
            "
          >
            <ExternalLink size={15} />
            Open in New Tab
          </a>

          <a
            href={activeCertificate.pdf}
            download
            className="
              flex items-center gap-2
              text-sm font-medium
              text-blue-600
              hover:underline
            "
          >
            <Download size={15} />
            Download PDF
          </a>

        </div>

      </dialog>

    </section>
  )
}

export default CertificateCarousel