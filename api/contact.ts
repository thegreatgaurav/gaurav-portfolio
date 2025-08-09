import type { VercelRequest, VercelResponse } from "@vercel/node";
import { z } from "zod";
import { contactFormSchema } from "../shared/schema";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Method Not Allowed" });
  }

  try {
    const data = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const validated = contactFormSchema.parse(data);

    console.log("Contact form submission:", validated);

    return res.status(200).json({
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: "Invalid form data",
        errors: error.errors,
      });
    }

    return res.status(500).json({ success: false, message: "Internal server error" });
  }
}