// import { NextResponse } from "next/server";
// import { z } from "zod";
// import { prisma } from "@/lib/db";

// const contactSchema = z.object({
//   name: z.string().trim().min(2).max(80),
//   email: z.email().max(120),
//   message: z.string().trim().min(10).max(2000),
// });

// export async function POST(request: Request) {
//   let body: unknown;

//   try {
//     body = await request.json();
//   } catch {
//     return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
//   }

//   const result = contactSchema.safeParse(body);
//   if (!result.success) {
//     return NextResponse.json({ error: "Please check your name, email, and message." }, { status: 400 });
//   }

//   if (prisma) {
//     try {
//       await prisma.contactMessage.create({ data: result.data });
//     } catch (error) {
//       console.error("Could not persist contact message", error);
//       return NextResponse.json({ error: "Message storage is temporarily unavailable." }, { status: 503 });
//     }
//   }

//   const notification = `New portfolio message\n\nName: ${result.data.name}\nEmail: ${result.data.email}\n\n${result.data.message}`;
//   if (process.env.RESEND_API_KEY) {
//     try {
//       await fetch("https://api.resend.com/emails", {
//         method: "POST",
//         headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
//         body: JSON.stringify({
//           from: "Portfolio <onboarding@resend.dev>",
//           to: [process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL || "millatsarkerhimel@example.com"],
//           subject: `Portfolio message from ${result.data.name}`,
//           text: notification,
//         }),
//       });
//     } catch (error) {
//       console.error("Resend delivery failed", error);
//     }
//   } else if (process.env.BREVO_API_KEY) {
//     try {
//       await fetch("https://api.brevo.com/v3/smtp/email", {
//         method: "POST",
//         headers: { "api-key": process.env.BREVO_API_KEY, "Content-Type": "application/json" },
//         body: JSON.stringify({
//           sender: { email: process.env.CONTACT_FROM_EMAIL || "millatsarkerhimel@example.com", name: "Portfolio" },
//           to: [{ email: process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL || "millatsarkerhimel@example.com" }],
//           subject: `Portfolio message from ${result.data.name}`,
//           textContent: notification,
//         }),
//       });
//     } catch (error) {
//       console.error("Brevo delivery failed", error);
//     }
//   }

//   return NextResponse.json({ success: true });
// }

// File path: src/app/api/contact/route.ts
// import { NextResponse } from "next/server";
// import { z } from "zod";
// import { prisma } from "@/lib/db";

// const contactSchema = z.object({
//   name: z.string().trim().min(2).max(80),
//   email: z.string().trim().email().max(120),
//   message: z.string().trim().min(10).max(2000),
// });

// export async function POST(request: Request) {
//   let body: unknown;

//   try {
//     body = await request.json();
//   } catch {
//     return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
//   }

//   const parsed = contactSchema.safeParse(body);
//   if (!parsed.success) {
//     return NextResponse.json(
//       { error: "Please check your name, email, and message." },
//       { status: 400 }
//     );
//   }

//   const toEmail =
//     process.env.CONTACT_TO_EMAIL ||
//     process.env.ADMIN_EMAIL ||
//     "dev.millatsarker@gmail.com";
//   const fromEmail =
//     process.env.CONTACT_FROM_EMAIL || "dev.millatsarker@gmail.com";

//   let savedId: string | null = null;
//   if (prisma) {
//     try {
//       const created = await prisma.contactMessage.create({ data: parsed.data });
//       savedId = created.id;
//     } catch (error) {
//       console.error("Could not persist contact message", error);
//       return NextResponse.json(
//         { error: "Message storage is temporarily unavailable." },
//         { status: 503 }
//       );
//     }
//   }

//   const notification = [
//     "New portfolio message",
//     "",
//     `Name: ${parsed.data.name}`,
//     `Email: ${parsed.data.email}`,
//     "",
//     parsed.data.message,
//   ].join("\n");

//   if (process.env.BREVO_API_KEY) {
//     try {
//       const brevoRes = await fetch("https://api.brevo.com/v3/smtp/email", {
//         method: "POST",
//         headers: {
//           "api-key": process.env.BREVO_API_KEY,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           sender: { email: fromEmail, name: "Millat Portfolio" },
//           to: [{ email: toEmail, name: "Millat Sarker" }],
//           replyTo: { email: parsed.data.email, name: parsed.data.name },
//           subject: `Portfolio message from ${parsed.data.name}`,
//           textContent: notification,
//         }),
//       });

//       if (!brevoRes.ok) {
//         const errText = await brevoRes.text();
//         console.error("Brevo delivery failed:", brevoRes.status, errText);
//         return NextResponse.json(
//           { error: "Message saved, but email delivery failed.", savedId },
//           { status: 502 }
//         );
//       }

//       return NextResponse.json({ success: true, savedId });
//     } catch (error) {
//       console.error("Brevo request error:", error);
//       return NextResponse.json(
//         { error: "Message saved, but email service is unreachable.", savedId },
//         { status: 502 }
//       );
//     }
//   }

//   if (process.env.RESEND_API_KEY) {
//     try {
//       const resendRes = await fetch("https://api.resend.com/emails", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           from: "Portfolio <onboarding@resend.dev>",
//           to: [toEmail],
//           reply_to: parsed.data.email,
//           subject: `Portfolio message from ${parsed.data.name}`,
//           text: notification,
//         }),
//       });

//       if (!resendRes.ok) {
//         const errText = await resendRes.text();
//         console.error("Resend delivery failed:", resendRes.status, errText);
//         return NextResponse.json(
//           { error: "Message saved, but email delivery failed.", savedId },
//           { status: 502 }
//         );
//       }

//       return NextResponse.json({ success: true, savedId });
//     } catch (error) {
//       console.error("Resend request error:", error);
//       return NextResponse.json(
//         { error: "Message saved, but email service is unreachable.", savedId },
//         { status: 502 }
//       );
//     }
//   }

//   return NextResponse.json(
//     { error: "No email provider API key is configured.", savedId },
//     { status: 500 }
//   );
// }





// File path: src/app/api/contact/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  message: z.string().trim().min(10).max(2000),
});

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your name, email, and message." },
      { status: 400 }
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL ||
    process.env.ADMIN_EMAIL ||
    "dev.millatsarker@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "millatsarker224@gmail.com";

  let savedId: string | null = null;
  if (prisma) {
    try {
      const created = await prisma.contactMessage.create({ data: parsed.data });
      savedId = created.id;
    } catch (error) {
      console.error("Could not persist contact message", error);
      return NextResponse.json(
        { error: "Message storage is temporarily unavailable." },
        { status: 503 }
      );
    }
  }

  const notification = [
    "New portfolio message",
    "",
    `Name: ${parsed.data.name}`,
    `Email: ${parsed.data.email}`,
    "",
    parsed.data.message,
  ].join("\n");

  if (process.env.BREVO_API_KEY) {
    try {
      const brevoRes = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender: { email: fromEmail, name: "Millat Portfolio" },
          to: [{ email: toEmail, name: "Millat Sarker" }],
          replyTo: { email: parsed.data.email, name: parsed.data.name },
          subject: `Portfolio message from ${parsed.data.name}`,
          textContent: notification,
        }),
      });

      if (!brevoRes.ok) {
        const errText = await brevoRes.text();
        console.error("Brevo delivery failed:", brevoRes.status, errText);
        return NextResponse.json(
          { error: "Message saved, but email delivery failed.", savedId },
          { status: 502 }
        );
      }

      return NextResponse.json({ success: true, savedId });
    } catch (error) {
      console.error("Brevo request error:", error);
      return NextResponse.json(
        { error: "Message saved, but email service is unreachable.", savedId },
        { status: 502 }
      );
    }
  }

  if (process.env.RESEND_API_KEY) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: parsed.data.email,
          subject: `Portfolio message from ${parsed.data.name}`,
          text: notification,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend delivery failed:", resendRes.status, errText);
        return NextResponse.json(
          { error: "Message saved, but email delivery failed.", savedId },
          { status: 502 }
        );
      }

      return NextResponse.json({ success: true, savedId });
    } catch (error) {
      console.error("Resend request error:", error);
      return NextResponse.json(
        { error: "Message saved, but email service is unreachable.", savedId },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    { error: "No email provider API key is configured.", savedId },
    { status: 500 }
  );
}