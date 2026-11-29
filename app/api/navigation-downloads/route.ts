import {
  getVerifiedDownloadUrl,
  isNavigationDownloadPackageId,
  isValidActivationCode,
} from "@/lib/download-access";

const noStoreHeaders = {
  "Cache-Control": "no-store",
};

export async function POST(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
      "application/json" ||
    Number(request.headers.get("content-length") ?? 0) > 2048
  ) {
    return Response.json(
      { valid: false },
      { status: 400, headers: noStoreHeaders },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { valid: false },
      { status: 400, headers: noStoreHeaders },
    );
  }

  if (typeof body !== "object" || body === null) {
    return Response.json(
      { valid: false },
      { status: 400, headers: noStoreHeaders },
    );
  }

  const packageId = "packageId" in body ? body.packageId : undefined;
  const code = "code" in body ? body.code : undefined;

  if (
    !isNavigationDownloadPackageId(packageId) ||
    typeof code !== "string" ||
    !isValidActivationCode(code)
  ) {
    return Response.json(
      { valid: false },
      { status: 400, headers: noStoreHeaders },
    );
  }

  const downloadUrl = getVerifiedDownloadUrl(packageId, code);
  return Response.json(
    { valid: downloadUrl !== null },
    { headers: noStoreHeaders },
  );
}
