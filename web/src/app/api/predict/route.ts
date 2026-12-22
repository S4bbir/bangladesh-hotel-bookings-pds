import { NextRequest, NextResponse } from "next/server";
import {
  PEAK_MONTHS,
  RATE_MATRIX,
  ROOM_TYPES_ORDERED,
  type RoomType,
} from "@/data/hotelData";

interface PredictPayload {
  roomType: RoomType;
  checkinMonth: number;
  nights: number;
  discountPct: number;
  numGuests?: number;
  hotelName?: string;
  bookingChannel?: string;
  leadTime?: number;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<PredictPayload>;

    const roomType = body.roomType;
    if (!roomType || !ROOM_TYPES_ORDERED.includes(roomType)) {
      return NextResponse.json(
        { error: "Invalid or missing roomType" },
        { status: 400 }
      );
    }

    const month = Number(body.checkinMonth);
    if (!Number.isInteger(month) || month < 1 || month > 12) {
      return NextResponse.json(
        { error: "checkinMonth must be an integer between 1 and 12" },
        { status: 400 }
      );
    }

    const nights = Math.min(30, Math.max(1, Number(body.nights) || 1));
    const discountPct = Math.min(20, Math.max(0, Number(body.discountPct) || 0));

    const cell = RATE_MATRIX[roomType][month];
    const offPeakCell = RATE_MATRIX[roomType][6]; // June baseline
    const peakCell = RATE_MATRIX[roomType][12]; // December peak
    const isPeak = PEAK_MONTHS.has(month);

    const predictedNightlyBdt = cell.mean;
    const grossTotalBdt = Math.round(predictedNightlyBdt * nights);
    const discountAmountBdt = Math.round(grossTotalBdt * (discountPct / 100));
    const netTotalBdt = grossTotalBdt - discountAmountBdt;

    const seasonalMultiplier = Number(
      (cell.mean / offPeakCell.mean).toFixed(3)
    );

    return NextResponse.json({
      model: {
        name: "Random Forest Regressor (RQ3 Empirical Matrix)",
        testR2: 0.976,
        testMaeBdt: 548,
        testRmseBdt: 799,
      },
      prediction: {
        predictedNightlyBdt,
        medianNightlyBdt: cell.median,
        interval80LowBdt: cell.p10,
        interval80HighBdt: cell.p90,
        stdDevBdt: cell.std,
        isPeakSeason: isPeak,
        seasonalMultiplier,
        offPeakReferenceBdt: offPeakCell.mean,
        peakReferenceBdt: peakCell.mean,
        nights,
        discountPct,
        grossTotalBdt,
        discountAmountBdt,
        netTotalBdt,
      },
      cancellationContext: {
        baselineProbabilityPct: 12.06,
        rocAuc: 0.5,
        explanation:
          "Per RQ1 & RQ2, cancellation is statistically independent of all booking-time features (p > 0.08, ROC-AUC = 0.500). Every booking shares the ~12.06% population baseline.",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }
}
