import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { serviceId, date, slot, patient } = body;

        // Validation
        if (!serviceId || !date || !slot || !patient?.name || !patient?.phone) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        if (!patient.consent) {
            return NextResponse.json({ error: "CONSENT_REQUIRED" }, { status: 400 });
        }

        // Mock Database interaction
        // await db.bookings.create(...)

        return NextResponse.json({
            status: "success",
            bookingId: `MD-${Math.floor(Math.random() * 100000)}`
        });

    } catch (error) {
        return NextResponse.json({ error: "Invalid Request" }, { status: 500 });
    }
}
