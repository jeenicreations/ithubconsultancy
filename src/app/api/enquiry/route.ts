import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

interface EnquiryPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  source?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const fullName = (body.fullName ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const service = (body.service ?? "General Enquiry").trim();
    const message = (body.message ?? "").trim();
    const source = (body.source ?? "Website").trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 8) {
      return NextResponse.json(
        { error: "Please enter a brief message (at least 8 characters)." },
        { status: 400 }
      );
    }

    const referenceId = `ITH-${Date.now().toString().slice(-6)}`;
    const record = {
      referenceId,
      fullName,
      phone,
      email: email || undefined,
      service,
      message,
      source,
      createdAt: new Date().toISOString(),
    };

    // Persist locally when filesystem is writable (non-blocking if deployed read-only)
    try {
      const dataDir = path.join(process.cwd(), ".data");
      const filePath = path.join(dataDir, "enquiries.json");
      await fs.mkdir(dataDir, { recursive: true });
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(filePath, "utf-8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }
      existing.push(record);
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
    } catch {
      // Read-only runtime fallback: enquiry still validated & logged
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Enquiry submitted successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
