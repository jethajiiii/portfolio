import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { NextResponse } from "next/server"

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  const pdf = await readFile(
    join(process.cwd(), "public/Mukul-Bhardwaj-Resume.pdf")
  )

  return new NextResponse(pdf, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Mukul-Bhardwaj-Resume.pdf"',
    },
  })
}
