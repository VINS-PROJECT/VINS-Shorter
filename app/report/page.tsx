
import type { Metadata } from "next";

import ReportForm from "../../src/components/ReportForm";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {

  title: "Report Abuse",

  description:
    "Report harmful, fraudulent, or malicious shortened links on VLINK.",

};


/* ========================================
   REPORT PAGE
======================================== */

export default function ReportPage() {

  return (

    <section
      className="
        container-main
        min-h-[70vh]
        py-14 md:py-24
      "
    >

      <ReportForm />

    </section>

  );

}
