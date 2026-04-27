type FreshaAvailabilityRequest = {
  serviceId: string;
  stylistId?: string;
  date: string;
};

/**
 * Lazy Fresha API helper placeholder for availability and booking integration.
 */
export async function getFreshaAvailability(_request: FreshaAvailabilityRequest) {
  if (!process.env.FRESHA_API_KEY) {
    return ["09:00", "11:30", "14:00", "16:30"];
  }

  throw new Error("Fresha API wiring requires approved account endpoints.");
}
