
/* ========================================
   LOADING PAGE
======================================== */

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="
        flex
        min-h-[60vh]
        w-full
        items-center
        justify-center
        bg-background
      "
    >
      <div
        className="
          h-9 w-9
          animate-spin
          rounded-full
          border-[3px]
          border-border
          border-t-brand
          motion-reduce:animate-none
        "
      />
    </div>
  );
}
