export async function GET(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "Unknown IP";

  return Response.json({ status: true, message: "IP detected", ip });
}
