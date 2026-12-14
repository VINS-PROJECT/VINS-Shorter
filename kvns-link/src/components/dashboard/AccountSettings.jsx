
"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  Trash2,
  LoaderCircle,
  AlertCircle,
  CircleCheck,
  X,
} from "lucide-react";

import { createSupabaseBrowser } from "../../lib/supabase/client";
import Captcha from "../security/Captcha";
import useCaptcha from "../../hooks/useCaptcha";


/* ========================================
   STYLES
======================================== */

const inputClass = `
  w-full rounded-md
  border border-border
  bg-background
  px-4 py-3
  text-sm outline-none
  transition-colors
  focus:border-brand
  disabled:opacity-60
`;

const primaryButton = `
  inline-flex items-center justify-center gap-2
  rounded-md bg-brand
  px-5 py-3
  text-sm font-semibold
  transition-colors
  hover:bg-foreground hover:text-white
  disabled:opacity-50
`;

const secondaryButton = `
  inline-flex items-center justify-center gap-2
  rounded-md border border-border
  px-5 py-3
  text-sm font-medium
  transition-colors
  hover:bg-foreground hover:text-white
  disabled:opacity-50
`;


/* ========================================
   SETTINGS SECTION
======================================== */

function SettingsSection({
  title,
  description,
  icon: Icon,
  children,
}) {

  return (
    <section
      className="
        grid grid-cols-1 gap-6
        py-8
        md:grid-cols-[240px_minmax(0,1fr)]
        lg:gap-10
      "
    >

      <div>

        <div className="flex items-center gap-2.5">

          <Icon
            size={19}
            strokeWidth={1.8}
            className="text-[#9A6A25]"
          />

          <h2 className="text-base font-semibold">
            {title}
          </h2>

        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted">
          {description}
        </p>

      </div>

      <div className="min-w-0 max-w-xl">
        {children}
      </div>

    </section>
  );

}


/* ========================================
   STATUS MESSAGE
======================================== */

function StatusMessage({ message, error }) {

  if (!message && !error) return null;

  return (
    <div
      role={error ? "alert" : "status"}
      className={`
        mt-4 flex items-start gap-2.5
        rounded-md p-3
        text-xs leading-relaxed

        ${
          error
            ? "bg-red-50 text-red-700"
            : "bg-green-50 text-green-700"
        }
      `}
    >

      {error ? (
        <AlertCircle size={17} className="shrink-0" />
      ) : (
        <CircleCheck size={17} className="shrink-0" />
      )}

      <p>{error || message}</p>

    </div>
  );

}


/* ========================================
   ACCOUNT SETTINGS
======================================== */

export default function AccountSettings({
  fullName,
  email,
  memberSince,
}) {

  const router = useRouter();

  const deleteDialog = useRef(null);
  const passwordCaptcha = useCaptcha();
  const deleteCaptcha = useCaptcha();

  const [name, setName] = useState(fullName);
  const [savedName, setSavedName] = useState(fullName);

  const [newEmail, setNewEmail] = useState("");

  const [deletePassword, setDeletePassword] = useState("");
  const [deleteConfirmation, setDeleteConfirmation] = useState("");

  const [busy, setBusy] = useState(null);

  const [notice, setNotice] = useState({
    section: "",
    message: "",
    error: "",
  });


  const initial = savedName
    .charAt(0)
    .toUpperCase();


  /* ======================================
     NOTIFICATIONS
  ====================================== */

  const resetNotice = (section) => {

    setNotice({
      section,
      message: "",
      error: "",
    });

  };


  const success = (section, message) => {

    setNotice({
      section,
      message,
      error: "",
    });

  };


  const fail = (section, error) => {

    setNotice({
      section,
      message: "",
      error,
    });

  };


  const renderNotice = (section) => {

    if (notice.section !== section) return null;

    return (
      <StatusMessage
        message={notice.message}
        error={notice.error}
      />
    );

  };


  /* ======================================
     UPDATE PERSONAL INFORMATION
  ====================================== */

  const updateProfile = async (event) => {

    event.preventDefault();

    if (busy) return;

    resetNotice("profile");

    const fullName = name.trim();

    if (
      fullName.length < 2 ||
      fullName.length > 80
    ) {

      fail(
        "profile",
        "Full name must contain 2–80 characters."
      );

      return;

    }

    setBusy("profile");

    try {

      const supabase = createSupabaseBrowser();

      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: fullName,
        },
      });

      if (error) throw error;

      setName(fullName);
      setSavedName(fullName);

      success(
        "profile",
        "Your profile has been updated successfully."
      );

      router.refresh();

    } catch {

      fail(
        "profile",
        "Unable to update your profile."
      );

    } finally {

      setBusy(null);

    }

  };


  /* ======================================
     CHANGE EMAIL
  ====================================== */

  const changeEmail = async (event) => {

    event.preventDefault();

    if (busy) return;

    resetNotice("email");

    const address = newEmail
      .trim()
      .toLowerCase();

    if (
      !address ||
      address === email.toLowerCase()
    ) {

      fail(
        "email",
        "Please enter a different email address."
      );

      return;

    }

    setBusy("email");

    try {

      const supabase = createSupabaseBrowser();

      const { error } = await supabase.auth.updateUser(
        {
          email: address,
        },
        {
          emailRedirectTo:
            `${window.location.origin}/auth/confirm`,
        }
      );

      if (error) throw error;

      setNewEmail("");

      success(
        "email",
        "Confirmation requested. Check your current and new email addresses to complete the change."
      );

    } catch {

      fail(
        "email",
        "Unable to request an email change. Please try again later."
      );

    } finally {

      setBusy(null);

    }

  };


  /* ======================================
     CHANGE PASSWORD VIA EMAIL
  ====================================== */

  const changePassword = async () => {

    if (busy) return;

    resetNotice("password");

    if (!passwordCaptcha.token) {

      fail(
        "password",
        "Please complete the security verification."
      );

      return;

    }

    setBusy("password");

    try {

      const supabase = createSupabaseBrowser();

      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email,
          {
            redirectTo:
              `${window.location.origin}/auth/confirm`,
            captchaToken: passwordCaptcha.token,
          }
        );

      if (error) throw error;

      success(
        "password",
        "Password reset requested. Check your email for the secure link."
      );

    } catch {

      fail(
        "password",
        "Unable to send the reset link. Please try again later."
      );

    } finally {

      setBusy(null);
      passwordCaptcha.reset();

    }

  };


  /* ======================================
     DELETE ACCOUNT
  ====================================== */

  const deleteAccount = async (event) => {

    event.preventDefault();

    if (busy) return;

    resetNotice("delete");

    if (
      deleteConfirmation !== "DELETE" ||
      !deletePassword ||
      !deleteCaptcha.token
    ) {

      fail(
        "delete",
        "Enter your password and type DELETE to confirm."
      );

      return;

    }

    setBusy("delete");

    try {

      const response = await fetch("/api/account", {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          password: deletePassword,
          confirmation: deleteConfirmation,
          captchaToken: deleteCaptcha.token,
        }),
      });

      const data = await response.json();

      if (!response.ok) {

        throw new Error(
          data.error || "Unable to delete account."
        );

      }

      const supabase = createSupabaseBrowser();

      try {

        await supabase.auth.signOut({
          scope: "local",
        });

      } finally {

        window.location.replace("/");

      }

    } catch (error) {

      fail(
        "delete",
        error.message || "Unable to delete account."
      );

      setBusy(null);

    } finally {

      setDeletePassword("");
      deleteCaptcha.reset();

    }

  };


  const closeDeleteDialog = () => {

    if (busy === "delete") return;

    deleteDialog.current?.close();

  };


  return (
    <div>

      {/* PAGE HEADER */}

      <div>

        <h1 className="text-[28px] font-semibold tracking-tight md:text-[32px]">
          Settings
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your personal account and security preferences.
        </p>

      </div>


      {/* ==================================
         ACCOUNT PROFILE
      ================================== */}

      <div className="mt-9 flex items-center gap-4">

        <div
          className="
            flex h-16 w-16 shrink-0
            items-center justify-center
            rounded-full bg-brand
            text-2xl font-semibold
          "
        >
          {initial}
        </div>

        <div className="min-w-0">

          <h2 className="truncate text-lg font-semibold">
            {savedName}
          </h2>

          <p className="mt-1 truncate text-sm text-muted">
            {email}
          </p>

        </div>

      </div>


      {/* ==================================
         PERSONAL INFORMATION
      ================================== */}

      <div className="mt-8 divide-y divide-border">

        <SettingsSection
          title="Personal Information"
          description="Update your name and personal profile information."
          icon={UserRound}
        >

          <form onSubmit={updateProfile}>

            <label
              htmlFor="full-name"
              className="mb-2 block text-sm font-medium"
            >
              Full name
            </label>

            <input
              id="full-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              minLength={2}
              maxLength={80}
              required
              disabled={!!busy}
              className={inputClass}
            />

            <button
              type="submit"
              disabled={
                !!busy ||
                name.trim() === savedName
              }
              className={`${primaryButton} mt-4`}
            >

              {busy === "profile" && (
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />
              )}

              Save Changes

            </button>

          </form>

          {renderNotice("profile")}

        </SettingsSection>


        {/* ==================================
           ACCOUNT INFORMATION
        ================================== */}

        <SettingsSection
          title="Account Information"
          description="General information about your VLINK account."
          icon={CalendarDays}
        >

          <div className="space-y-5">

            <div>

              <p className="text-xs text-muted">
                Account type
              </p>

              <p className="mt-2 text-sm font-medium">
                Personal
              </p>

            </div>

            <div>

              <p className="text-xs text-muted">
                Member since
              </p>

              <p className="mt-2 text-sm font-medium">
                {memberSince}
              </p>

            </div>

          </div>

        </SettingsSection>


        {/* ==================================
           EMAIL ADDRESS
        ================================== */}

        <SettingsSection
          title="Email Address"
          description="Manage the email address associated with your account."
          icon={Mail}
        >

          <p className="text-xs text-muted">
            Current email address
          </p>

          <p className="mt-2 break-all text-sm font-medium">
            {email}
          </p>

          <form
            onSubmit={changeEmail}
            className="mt-5"
          >

            <label
              htmlFor="new-email"
              className="mb-2 block text-sm font-medium"
            >
              New email address
            </label>

            <input
              id="new-email"
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
              disabled={!!busy}
              className={inputClass}
            />

            <p className="mt-3 text-xs leading-relaxed text-muted">
              You will need to confirm the change through
              your current and new email addresses.
            </p>

            <button
              type="submit"
              disabled={!!busy || !newEmail.trim()}
              className={`${secondaryButton} mt-4`}
            >

              {busy === "email" && (
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />
              )}

              Change Email

            </button>

          </form>

          {renderNotice("email")}

        </SettingsSection>


        {/* ==================================
           PASSWORD & SECURITY
        ================================== */}

        <SettingsSection
          title="Password & Security"
          description="Protect your account by managing your password."
          icon={ShieldCheck}
        >

          <p className="text-sm font-medium">
            Change password
          </p>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            Request a secure password reset link
            sent to your registered email address.
          </p>

          <button
            type="button"
            onClick={changePassword}
            disabled={
              !!busy ||
              !email ||
              !passwordCaptcha.token
            }
            className={`${secondaryButton} mt-5`}
          >

            {busy === "password" && (
              <LoaderCircle
                size={16}
                className="animate-spin"
              />
            )}

            Send Reset Link

          </button>

          <div className="mt-5">

            <Captcha
              key={passwordCaptcha.widgetKey}
              onVerify={passwordCaptcha.setToken}
              action="change_password"
            />

          </div>

          {renderNotice("password")}

        </SettingsSection>


        {/* ==================================
           DELETE ACCOUNT
        ================================== */}

        <SettingsSection
          title="Delete Account"
          description="Permanently remove your VLINK account."
          icon={Trash2}
        >

          <p className="text-sm leading-relaxed text-muted">
            Deleting your account will deactivate all your
            shortened links and remove their analytics.
            This action cannot be undone.
          </p>

          <button
            type="button"
            disabled={!!busy}
            onClick={() => {

              resetNotice("delete");

              setDeletePassword("");
              setDeleteConfirmation("");
              deleteCaptcha.reset();

              deleteDialog.current?.showModal();

            }}
            className="
              mt-5 inline-flex items-center gap-2
              rounded-md border border-red-600
              px-5 py-3 text-sm font-medium
              text-red-600 transition-colors
              hover:bg-red-600 hover:text-white
              disabled:opacity-50
            "
          >

            <Trash2 size={16} />

            Delete Account

          </button>

        </SettingsSection>

      </div>


      {/* ==================================
         DELETE CONFIRMATION DIALOG
      ================================== */}

      <dialog
        ref={deleteDialog}
        aria-labelledby="delete-account-title"
        onCancel={(event) => {

          if (busy === "delete") {
            event.preventDefault();
          }

        }}
        onClose={() => {

          setDeletePassword("");
          setDeleteConfirmation("");
          deleteCaptcha.reset();

        }}
        className="
          m-auto w-[calc(100%-2rem)]
          max-w-[440px] max-h-[90dvh]
          overflow-y-auto
          rounded-lg border border-border
          bg-background p-6
          text-foreground backdrop:bg-black/50
        "
      >

        <div className="flex items-center justify-between">

          <h2
            id="delete-account-title"
            className="text-xl font-semibold"
          >
            Delete your account?
          </h2>

          <button
            type="button"
            aria-label="Close dialog"
            disabled={busy === "delete"}
            onClick={closeDeleteDialog}
            className="p-2 text-muted hover:text-foreground"
          >
            <X size={20} />
          </button>

        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted">
          Your account and link analytics will be permanently
          removed. All your short links will stop working.
          This action cannot be undone.
        </p>

        <form
          onSubmit={deleteAccount}
          className="mt-6 space-y-5"
        >

          <div>

            <label
              htmlFor="delete-password"
              className="mb-2 block text-sm font-medium"
            >
              Current password
            </label>

            <input
              id="delete-password"
              type="password"
              value={deletePassword}
              onChange={(e) =>
                setDeletePassword(e.target.value)
              }
              autoComplete="current-password"
              required
              disabled={busy === "delete"}
              className={inputClass}
            />

          </div>

          <div>

            <label
              htmlFor="delete-confirmation"
              className="mb-2 block text-sm font-medium"
            >
              Type DELETE to confirm
            </label>

            <input
              id="delete-confirmation"
              value={deleteConfirmation}
              onChange={(e) =>
                setDeleteConfirmation(e.target.value)
              }
              autoComplete="off"
              placeholder="DELETE"
              required
              disabled={busy === "delete"}
              className={inputClass}
            />

          </div>

          {renderNotice("delete")}

          <Captcha
            key={deleteCaptcha.widgetKey}
            onVerify={deleteCaptcha.setToken}
            action="delete_account"
          />

          <div className="flex flex-wrap gap-3">

            <button
              type="submit"
              disabled={
                !!busy ||
                !deletePassword ||
                deleteConfirmation !== "DELETE" ||
                !deleteCaptcha.token
              }
              className="
                inline-flex items-center justify-center gap-2
                rounded-md bg-red-600
                px-5 py-3
                text-sm font-semibold text-white
                transition-colors hover:bg-red-700
                disabled:opacity-50
              "
            >

              {busy === "delete" && (
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />
              )}

              Delete Account

            </button>

            <button
              type="button"
              onClick={closeDeleteDialog}
              disabled={busy === "delete"}
              className={secondaryButton}
            >
              Cancel
            </button>

          </div>

        </form>

      </dialog>

    </div>
  );

}
