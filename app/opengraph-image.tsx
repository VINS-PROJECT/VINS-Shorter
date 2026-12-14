
import { ImageResponse } from "next/og";


/* ========================================
   IMAGE CONFIGURATION
======================================== */

export const alt =
  "VLINK — Short links. Endless possibilities.";

export const size = {

  width: 1200,

  height: 630,

};

export const contentType = "image/png";


/* ========================================
   OPEN GRAPH IMAGE
======================================== */

export default function OpenGraphImage() {

  return new ImageResponse(

    (

      <div
        style={{

          display: "flex",

          flexDirection: "column",

          justifyContent: "space-between",

          width: "100%",

          height: "100%",

          backgroundColor: "#FCFAF5",

          color: "#171717",

          padding: "64px 76px",

        }}
      >

        {/* BRAND */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 42,
            fontWeight: 700,
            letterSpacing: "-2px",
          }}
        >

          VLINK

          <span style={{ color: "#EAB865" }}>
            .
          </span>

        </div>


        {/* MAIN CONTENT */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >

          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: "-4px",
              lineHeight: 1.15,
            }}
          >

            Short links.

          </div>

          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: "-4px",
              lineHeight: 1.15,
              color: "#9A6A25",
            }}
          >

            Endless possibilities.

          </div>

          <div
            style={{
              marginTop: 26,
              fontSize: 25,
              color: "#737373",
            }}
          >

            Shorten. Manage. Track.

          </div>

        </div>


        {/* FOOTER */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >

          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 500,
              color: "#737373",
            }}
          >

            kvns.web.id

          </div>

          <div
            style={{
              width: 90,
              height: 6,
              backgroundColor: "#EAB865",
            }}
          />

        </div>

      </div>

    ),

    {

      ...size,

    }

  );

}
