
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Search,
  Plus,
  Copy,
  Check,
  Pencil,
  Trash2,
  Power,
  ExternalLink,
  Link2,
  MousePointerClick,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  ChartNoAxesCombined,
} from "lucide-react";

import ShortenerForm from "../ShortenerForm";
import QRCodeButton from "./QRCodeButton";


/* ========================================
   STYLES
======================================== */

const inputClass = `
  w-full rounded-md
  border border-border
  bg-background
  px-4 py-3
  text-sm
  outline-none
  focus:border-brand
`;

const primaryButton = `
  inline-flex items-center justify-center gap-2
  rounded-md
  bg-brand
  px-5 py-3
  text-sm font-semibold
  transition-colors
  hover:bg-foreground hover:text-white
  disabled:opacity-60
`;

const actionButton = `
  flex h-9 w-9
  items-center justify-center
  rounded-md
  text-muted
  transition-colors
  hover:bg-foreground hover:text-white
  disabled:opacity-50
`;


/* ========================================
   MY LINKS
======================================== */

export default function MyLinks({
  links,
  total,
  page,
  pageSize,
  search,
  status,
  hasError,
}) {

  const router = useRouter();

  const [copied, setCopied] = useState(null);
  const [busy, setBusy] = useState(null);

  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const [deleting, setDeleting] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");


  const totalPages = Math.max(
    1,
    Math.ceil(total / pageSize)
  );


  /* ======================================
     PAGINATION URL
  ====================================== */

  const pageURL = (nextPage) => {

    const params = new URLSearchParams();

    if (search) params.set("q", search);

    if (status !== "all") {
      params.set("status", status);
    }

    params.set("page", String(nextPage));

    return `/dashboard/links?${params.toString()}`;

  };


  /* ======================================
     COPY SHORT LINK
  ====================================== */

  const copyLink = async (link) => {

    setError("");

    try {

      await navigator.clipboard.writeText(
        link.shortUrl
      );

      setCopied(link.id);

    } catch {

      setError("Unable to copy the link.");

    }

  };


  /* ======================================
     OPEN EDIT FORM
  ====================================== */

  const openEdit = (link) => {

    setEditing(link.id);
    setDeleting(null);

    setTitle(link.title || "");
    setUrl(link.destination_url);

    setError("");
    setMessage("");

  };


  /* ======================================
     API REQUEST
  ====================================== */

  const manageLink = async (
    id,
    method,
    body,
    successMessage
  ) => {

    if (busy) return;

    setBusy(id);
    setError("");
    setMessage("");

    try {

      const response = await fetch(
        `/api/links/${id}`,
        {
          method,

          headers: {
            "Content-Type": "application/json",
          },

          ...(body
            ? { body: JSON.stringify(body) }
            : {}),
        }
      );

      const data = await response.json();

      if (!response.ok) {

        throw new Error(
          data.error || "Unable to update link."
        );

      }

      setEditing(null);
      setDeleting(null);
      setMessage(successMessage);

      router.refresh();

    } catch (err) {

      setError(
        err.message || "Something went wrong."
      );

    } finally {

      setBusy(null);

    }

  };


  return (
    <div>


      {/* ======================================
         HEADER
      ====================================== */}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h1 className="text-[28px] font-semibold tracking-tight md:text-[32px]">
            My Links
          </h1>

          <p className="mt-2 text-sm text-muted">
            Create, organize, and manage your shortened links.
          </p>

        </div>

        <a
          href="#create-link"
          className={primaryButton}
        >
          <Plus size={18} />

          Create Link
        </a>

      </div>


      {/* ======================================
         SEARCH AND FILTER
      ====================================== */}

      <form
        key={`${search}-${status}`}
        action="/dashboard/links"
        method="GET"
        className="mt-8 flex flex-col gap-3 sm:flex-row"
      >

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            name="q"
            type="search"
            defaultValue={search}
            placeholder="Search by alias..."
            aria-label="Search links by alias"
            maxLength={32}
            className={`${inputClass} pl-11`}
          />

        </div>

        <select
          name="status"
          defaultValue={status}
          aria-label="Filter link status"
          className={`${inputClass} sm:w-40`}
        >

          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="expired">Expired</option>
          <option value="blocked">Blocked</option>

        </select>

        <button
          type="submit"
          className={primaryButton}
        >
          Filter
        </button>

        <Link
          href="/dashboard/links"
          className="
            inline-flex items-center justify-center
            rounded-md border border-border
            px-5 py-3 text-sm
            transition-colors
            hover:bg-foreground hover:text-white
          "
        >
          Reset
        </Link>

      </form>


      {/* ======================================
         NOTIFICATIONS
      ====================================== */}

      {(error || hasError) && (

        <p
          role="alert"
          className="mt-5 rounded-md bg-red-50 p-4 text-sm text-error"
        >
          {error || "Unable to load your links."}
        </p>

      )}

      {message && (

        <p
          role="status"
          className="mt-5 rounded-md bg-green-50 p-4 text-sm text-success"
        >
          {message}
        </p>

      )}


      {/* ======================================
         LINK LIST
      ====================================== */}

      <p className="mb-4 mt-8 text-sm text-muted">
        {total} {total === 1 ? "link" : "links"}
      </p>

      <div className="space-y-3">

        {!hasError && links.length === 0 && (

          <div className="rounded-lg border border-border py-16 text-center">

            <Link2
              size={28}
              className="mx-auto text-muted"
            />

            <h2 className="mt-4 text-base font-semibold">
              No links found.
            </h2>

            <p className="mt-2 text-sm text-muted">
              Create a link or adjust your search filters.
            </p>

          </div>

        )}

        {links.map((link) => (

          <article
            key={link.id}
            className="rounded-lg border border-border p-5"
          >

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

              {/* LINK INFORMATION */}

              <div className="min-w-0 flex-1">

                {link.title && (
                  <h2 className="mb-1 truncate text-sm font-semibold">
                    {link.title}
                  </h2>
                )}

                <a
                  href={link.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-2 font-semibold hover:text-[#9A6A25]"
                >

                  <span className="truncate">
                    {link.shortUrl.replace(/^https?:\/\//, "")}
                  </span>

                  <ExternalLink
                    size={14}
                    className="shrink-0 text-muted"
                  />

                </a>

                <p
                  title={link.destination_url}
                  className="mt-2 truncate text-xs text-muted"
                >
                  {link.destination_url}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">

                  <span className="flex items-center gap-1.5">
                    <MousePointerClick size={15} />
                    {link.clicks} clicks
                  </span>

                  <span
                    className={
                      link.status === "blocked"
                        ? "font-medium text-red-600"
                        : link.status === "active"
                        ? "font-medium text-success"
                        : "font-medium text-muted"
                    }
                  >
                    {link.status === "blocked"
                      ? "Blocked"
                      : link.status === "active"
                        ? "Active"
                        : link.status === "expired"
                          ? "Expired"
                          : "Inactive"}
                  </span>

                  {link.status === "blocked" && (
                    <p className="mt-3 text-xs leading-relaxed text-red-600">
                      This link has been restricted by VLINK moderation.
                    </p>
                  )}

                </div>

              </div>


              {/* LINK ACTIONS */}

              <div className="flex shrink-0 items-center gap-1">

                {/* ANALYTICS */}
                <Link
                  href={`/dashboard/analytics?link=${link.id}&days=7`}
                  title="View analytics"
                  aria-label="View link analytics"
                  className={actionButton}
                >
                  <ChartNoAxesCombined size={17} />
                </Link>

                {/* QR CODE */}
                <QRCodeButton
                  shortUrl={link.shortUrl}
                  slug={link.slug}
                  className={actionButton}
                />

                {/* COPY LINK */}
                <button
                  type="button"
                  title="Copy link"
                  aria-label="Copy link"
                  onClick={() => copyLink(link)}
                  className={actionButton}
                >

                  {copied === link.id
                    ? <Check size={17} />
                    : <Copy size={17} />
                  }

                </button>

                <button
                  type="button"
                  title="Edit link"
                  aria-label="Edit link"
                  disabled={
                    !!busy || link.status === "blocked"
                  }
                  onClick={() => openEdit(link)}
                  className={actionButton}
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  title={
                    link.is_active
                      ? "Deactivate link"
                      : "Activate link"
                  }
                  aria-label={
                    link.is_active
                      ? "Deactivate link"
                      : "Activate link"
                  }
                  disabled={
                    !!busy || link.status === "blocked"
                  }
                  onClick={() =>
                    manageLink(
                      link.id,
                      "PATCH",
                      {
                        action: "status",
                        isActive: !link.is_active,
                      },
                      link.is_active
                        ? "Link deactivated."
                        : "Link enabled."
                    )
                  }
                  className={actionButton}
                >
                  <Power size={17} />
                </button>

                <button
                  type="button"
                  title="Delete link"
                  aria-label="Delete link"
                  disabled={!!busy}
                  onClick={() => {
                    setDeleting(link.id);
                    setEditing(null);
                  }}
                  className="
                    flex h-9 w-9 items-center justify-center
                    rounded-md text-error
                    transition-colors
                    hover:bg-red-50
                    disabled:opacity-50
                  "
                >
                  <Trash2 size={17} />
                </button>

              </div>

            </div>


            {/* ==================================
               EDIT FORM
            ================================== */}

            {editing === link.id && (

              <form
                onSubmit={(event) => {

                  event.preventDefault();

                  manageLink(
                    link.id,
                    "PATCH",
                    {
                      action: "edit",
                      title,
                      url,
                    },
                    "Link updated successfully."
                  );

                }}
                className="mt-5 space-y-4 rounded-md bg-surface-alt p-4"
              >

                <div>

                  <label
                    htmlFor={`title-${link.id}`}
                    className="mb-2 block text-sm font-medium"
                  >
                    Link title
                  </label>

                  <input
                    id={`title-${link.id}`}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Optional title"
                    maxLength={100}
                    disabled={!!busy}
                    className={inputClass}
                  />

                </div>

                <div>

                  <label
                    htmlFor={`url-${link.id}`}
                    className="mb-2 block text-sm font-medium"
                  >
                    Destination URL
                  </label>

                  <input
                    id={`url-${link.id}`}
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                    disabled={!!busy}
                    className={inputClass}
                  />

                </div>

                <div className="flex flex-wrap gap-3">

                  <button
                    type="submit"
                    disabled={!!busy}
                    className={primaryButton}
                  >

                    {busy === link.id && (
                      <LoaderCircle size={16} className="animate-spin" />
                    )}

                    Save Changes

                  </button>

                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={() => setEditing(null)}
                    className="px-4 text-sm text-muted"
                  >
                    Cancel
                  </button>

                </div>

              </form>

            )}


            {/* ==================================
               DELETE CONFIRMATION
            ================================== */}

            {deleting === link.id && (

              <div className="mt-5 rounded-md bg-red-50 p-4">

                <h3 className="text-sm font-semibold">
                  Delete this link?
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-muted">
                  This short link will stop working and
                  will be removed from your dashboard.
                  This action cannot be undone here.
                </p>

                <div className="mt-4 flex gap-3">

                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={() =>
                      manageLink(
                        link.id,
                        "DELETE",
                        null,
                        "Link deleted successfully."
                      )
                    }
                    className="
                      rounded-md bg-red-600
                      px-4 py-2.5
                      text-sm font-medium text-white
                      hover:bg-red-700
                      disabled:opacity-50
                    "
                  >
                    Confirm Delete
                  </button>

                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={() => setDeleting(null)}
                    className="px-4 text-sm text-muted"
                  >
                    Cancel
                  </button>

                </div>

              </div>

            )}

          </article>

        ))}

      </div>


      {/* ======================================
         PAGINATION
      ====================================== */}

      {!hasError && (

        <div className="mt-6 flex items-center justify-between">

          <p className="text-xs text-muted">
            Page {page} of {totalPages}
          </p>

          <div className="flex items-center gap-2">

            {page > 1 && (

              <Link
                href={pageURL(page - 1)}
                aria-label="Previous page"
                className={actionButton}
              >
                <ChevronLeft size={19} />
              </Link>

            )}

            {page < totalPages && (

              <Link
                href={pageURL(page + 1)}
                aria-label="Next page"
                className={actionButton}
              >
                <ChevronRight size={19} />
              </Link>

            )}

          </div>

        </div>

      )}


      {/* ======================================
         CREATE LINK
      ====================================== */}

      <section
        id="create-link"
        className="mt-16 scroll-mt-8"
      >

        <h2 className="text-xl font-semibold">
          Create a New Link
        </h2>

        <p className="mb-6 mt-2 text-sm text-muted">
          Create a shortened link in your personal workspace.
        </p>

        <ShortenerForm
          onCreated={() => router.refresh()}
        />

      </section>

    </div>
  );

}
