export async function GET() {
  return Response.json({
    message: "Hello! This is running on a serverless function.",
    time: new Date().toISOString(),
  });
}