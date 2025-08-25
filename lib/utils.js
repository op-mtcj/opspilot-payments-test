export function getBaseUrl(req) {
  const protocol = (req.headers["x-forwarded-proto"] || "https");
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  return `${protocol}://${host}`;
}
