import {
  getVerifiedDownloadUrl,
  isNavigationDownloadPackageId,
  isValidActivationCode,
} from "@/lib/download-access";

const noStoreHeaders = {
  "Cache-Control": "no-store",
};

function invalidRequest(status: 400 | 403) {
  return new Response("Завантаження не дозволено. Поверніться та перевірте код.", {
    status,
    headers: {
      ...noStoreHeaders,
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

export async function POST(request: Request) {
  if (
    request.headers
      .get("content-type")
      ?.split(";")[0]
      .trim() !== "application/x-www-form-urlencoded" ||
    Number(request.headers.get("content-length") ?? 0) > 2048
  ) {
    return invalidRequest(400);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return invalidRequest(400);
  }

  const packageId = formData.get("packageId");
  const code = formData.get("code");
  if (
    !isNavigationDownloadPackageId(packageId) ||
    typeof code !== "string" ||
    !isValidActivationCode(code)
  ) {
    return invalidRequest(400);
  }

  const downloadUrl = getVerifiedDownloadUrl(packageId, code);
  if (!downloadUrl) return invalidRequest(403);

  return new Response(null, {
    status: 303,
    headers: {
      ...noStoreHeaders,
      Location: downloadUrl,
    },
  });
}
