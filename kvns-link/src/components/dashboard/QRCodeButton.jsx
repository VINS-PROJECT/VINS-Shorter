
"use client";

import { useId, useRef, useState } from "react";
import QRCode from "qrcode";

import {
  QrCode,
  X,
  Download,
  Check,
  RotateCcw,
  LoaderCircle,
} from "lucide-react";


/* ========================================
   CONFIGURATION
======================================== */

const foregroundColors = [
  "#171717",
  "#795A15",
  "#163F32",
  "#182C50",
];

const backgroundColors = [
  "#FFFFFF",
  "#FFF8EB",
  "#F5F5F5",
];

const sizes = [512, 1024, 2048];

const defaultForeground = "#171717";
const defaultBackground = "#FFFFFF";


/* ========================================
   BUTTON STYLES
======================================== */

const primaryButton = `
  inline-flex items-center justify-center gap-2
  rounded-md
  bg-brand
  px-4 py-3
  text-sm font-semibold
  text-foreground
  transition-colors duration-200
  hover:bg-foreground hover:text-white
  disabled:opacity-50
`;

const secondaryButton = `
  inline-flex items-center justify-center gap-2
  rounded-md
  border border-border
  px-4 py-3
  text-sm font-medium
  transition-colors duration-200
  hover:bg-foreground hover:text-white
  disabled:opacity-50
`;


/* ========================================
   QR CODE PREVIEW
======================================== */

function QRPreview({
  value,
  foreground,
  background,
}) {

  const qr = QRCode.create(value, {
    errorCorrectionLevel: "M",
  });

  const modules = qr.modules;
  const size = modules.size;

  const margin = 4;
  const viewSize = size + margin * 2;

  let path = "";

  for (let row = 0; row < size; row++) {

    for (let col = 0; col < size; col++) {

      if (modules.get(row, col)) {

        path += `
          M${col + margin} ${row + margin}
          h1v1h-1z
        `;

      }

    }

  }


  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="QR code preview"
      className="h-auto w-full"
    >

      <rect
        width={viewSize}
        height={viewSize}
        fill={background}
      />

      <path
        d={path}
        fill={foreground}
      />

    </svg>
  );

}


/* ========================================
   COLOR SELECTOR
======================================== */

function ColorSelector({
  label,
  colors,
  value,
  onChange,
  light = false,
}) {

  return (
    <div>

      <p className="mb-3 text-sm font-medium">
        {label}
      </p>

      <div className="flex flex-wrap items-center gap-2.5">

        {colors.map((color) => (

          <button
            key={color}
            type="button"
            title={color}
            aria-label={`Select ${label} ${color}`}
            aria-pressed={value === color}
            onClick={() => onChange(color)}
            style={{
              backgroundColor: color,
            }}
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-full
              border border-neutral-200
              transition-transform
              hover:scale-105
              focus-visible:outline-2
              focus-visible:outline-offset-2
            "
          >

            {value === color && (

              <Check
                size={16}
                className={
                  light
                    ? "text-black"
                    : "text-white"
                }
              />

            )}

          </button>

        ))}

      </div>

      <p className="mt-3 text-xs text-muted">
        {value}
      </p>

    </div>
  );

}


/* ========================================
   DOWNLOAD FILE
======================================== */

function downloadFile(href, filename) {

  const anchor =
    document.createElement("a");

  anchor.href = href;
  anchor.download = filename;

  document.body.appendChild(anchor);

  anchor.click();
  anchor.remove();

}


/* ========================================
   QR CODE CONTENT
======================================== */

function QRCodeContent({
  shortUrl,
  slug,
  titleId,
  onClose,
}) {

  const [foreground, setForeground] =
    useState(defaultForeground);

  const [background, setBackground] =
    useState(defaultBackground);

  const [size, setSize] = useState(1024);

  const [downloading, setDownloading] =
    useState(null);

  const [error, setError] = useState("");


  /* ======================================
     RESET CUSTOMIZATION
  ====================================== */

  const resetCustomization = () => {

    setForeground(defaultForeground);
    setBackground(defaultBackground);
    setSize(1024);
    setError("");

  };


  /* ======================================
     QR CODE OPTIONS
  ====================================== */

  const getOptions = () => ({

    width: size,

    margin: 4,

    errorCorrectionLevel: "M",

    color: {
      dark: foreground,
      light: background,
    },

  });


  /* ======================================
     DOWNLOAD QR CODE
  ====================================== */

  const handleDownload = async (format) => {

    if (downloading) return;

    setDownloading(format);
    setError("");

    const filename = `vlink-${slug || "qrcode"}`;

    try {

      const options = getOptions();


      /* DOWNLOAD PNG */

      if (format === "png") {

        const dataURL =
          await QRCode.toDataURL(shortUrl, {

            ...options,

            type: "image/png",

          });

        downloadFile(
          dataURL,
          `${filename}.png`
        );

      }


      /* DOWNLOAD SVG */

      if (format === "svg") {

        const svg = await QRCode.toString(
          shortUrl,
          {
            ...options,
            type: "svg",
          }
        );

        const blob = new Blob(
          [svg],
          {
            type: "image/svg+xml;charset=utf-8",
          }
        );

        const objectURL =
          URL.createObjectURL(blob);

        try {

          downloadFile(
            objectURL,
            `${filename}.svg`
          );

        } finally {

          window.setTimeout(() => {
            URL.revokeObjectURL(objectURL);
          }, 1000);

        }

      }

    } catch {

      setError(
        "Unable to generate QR code. Please try again."
      );

    } finally {

      setDownloading(null);

    }

  };


  return (
    <div className="p-5 sm:p-7">


      {/* ==================================
         HEADER
      ================================== */}

      <div className="flex items-start justify-between gap-4">

        <div>

          <h2
            id={titleId}
            className="
              text-xl font-semibold
              tracking-tight
            "
          >
            QR Code
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-muted">
            Customize and download your QR code.
          </p>

        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close QR code dialog"
          className="
            flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-md
            text-muted
            transition-colors
            hover:bg-foreground
            hover:text-white
          "
        >
          <X size={20} />
        </button>

      </div>


      {/* ==================================
         QR CODE PREVIEW
      ================================== */}

      <div className="mt-7 flex flex-col items-center">

        <div
          className="
            w-full max-w-[220px]
            overflow-hidden rounded-md
            border border-border
          "
        >

          <QRPreview
            value={shortUrl}
            foreground={foreground}
            background={background}
          />

        </div>

        <p
          className="
            mt-4 max-w-full
            break-all text-center
            text-sm font-semibold
          "
        >
          {shortUrl.replace(/^https?:\/\//, "")}
        </p>

        <p className="mt-2 text-center text-xs text-muted">
          Scan to open this short link.
        </p>

      </div>


      {/* ==================================
         CUSTOMIZATION
      ================================== */}

      <div className="mt-8">

        <div className="flex items-center justify-between">

          <h3 className="text-sm font-semibold">
            Customization
          </h3>

          <button
            type="button"
            onClick={resetCustomization}
            className="
              inline-flex items-center gap-1.5
              text-xs text-muted
              hover:text-foreground
            "
          >

            <RotateCcw size={13} />

            Reset

          </button>

        </div>


        {/* COLORS */}

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">

          <ColorSelector
            label="Foreground"
            colors={foregroundColors}
            value={foreground}
            onChange={setForeground}
          />

          <ColorSelector
            label="Background"
            colors={backgroundColors}
            value={background}
            onChange={setBackground}
            light
          />

        </div>


        {/* EXPORT SIZE */}

        <div className="mt-6">

          <p className="mb-3 text-sm font-medium">
            Export size
          </p>

          <div className="grid grid-cols-3 gap-2">

            {sizes.map((item) => (

              <button
                key={item}
                type="button"
                aria-pressed={size === item}
                onClick={() => setSize(item)}
                className={`
                  rounded-md
                  border px-2 py-2.5
                  text-xs font-medium
                  transition-colors

                  ${
                    size === item
                      ? "border-brand bg-brand-soft text-[#795A15]"
                      : "border-border text-muted hover:border-brand"
                  }
                `}
              >
                {item} px
              </button>

            ))}

          </div>

          <p className="mt-2 text-xs leading-relaxed text-muted">
            SVG remains scalable at any size.
          </p>

        </div>

      </div>


      {/* ERROR STATE */}

      {error && (

        <p
          role="alert"
          className="
            mt-5 rounded-md
            bg-red-50 p-3
            text-xs text-error
          "
        >
          {error}
        </p>

      )}


      {/* ==================================
         DOWNLOAD BUTTONS
      ================================== */}

      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

        <button
          type="button"
          disabled={!!downloading}
          onClick={() => handleDownload("png")}
          className={primaryButton}
        >

          {downloading === "png" ? (

            <LoaderCircle
              size={16}
              className="animate-spin"
            />

          ) : (

            <Download size={16} />

          )}

          Download PNG

        </button>

        <button
          type="button"
          disabled={!!downloading}
          onClick={() => handleDownload("svg")}
          className={secondaryButton}
        >

          {downloading === "svg" ? (

            <LoaderCircle
              size={16}
              className="animate-spin"
            />

          ) : (

            <Download size={16} />

          )}

          Download SVG

        </button>

      </div>


      {/* INFORMATION */}

      <p className="mt-5 text-center text-xs leading-relaxed text-muted">
        Test your QR code before printing or sharing.
      </p>

    </div>
  );

}


/* ========================================
   QR CODE BUTTON
======================================== */

export default function QRCodeButton({
  shortUrl,
  slug,
  className = "",
}) {

  const dialogRef = useRef(null);

  const titleId = useId();

  const [open, setOpen] = useState(false);


  /* OPEN DIALOG */

  const openDialog = () => {

    setOpen(true);

    dialogRef.current?.showModal();

  };


  /* CLOSE DIALOG */

  const closeDialog = () => {

    dialogRef.current?.close();

  };


  return (
    <>

      {/* ACTION BUTTON */}

      <button
        type="button"
        title="Generate QR code"
        aria-label="Generate QR code"
        aria-haspopup="dialog"
        onClick={openDialog}
        className={className}
      >

        <QrCode size={17} />

      </button>


      {/* QR CODE DIALOG */}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        className="
          m-auto
          w-[calc(100%-2rem)]
          max-w-[480px]
          max-h-[90dvh]
          overflow-y-auto
          rounded-xl
          border border-border
          bg-background
          p-0
          text-foreground
          backdrop:bg-black/50
        "
      >

        {open && (

          <QRCodeContent
            shortUrl={shortUrl}
            slug={slug}
            titleId={titleId}
            onClose={closeDialog}
          />

        )}

      </dialog>

    </>
  );

}
