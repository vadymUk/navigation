import "server-only";

import type { NavigationDownloadPackageId } from "@/data/navigation-downloads";

type DownloadAccess = {
  activationCode: string;
  googleDriveUrl: string;
  isEnabled: boolean;
};

export const downloadAccess: Record<
  NavigationDownloadPackageId,
  DownloadAccess
> = {
  "igo-navigation": {
    activationCode: "1a2b3c",
    googleDriveUrl:
      "https://drive.google.com/drive/folders/1qhZYQphoZj2AryNaZmvTANTvmAzUnbPv?usp=sharing",
    isEnabled: true,
  },
  "sygic-truck": {
    activationCode: "4d5e6f",
    googleDriveUrl:
      "https://drive.google.com/drive/folders/1zOVCzzY3eiXIaCdpV4312UdzpLSm7I0m?usp=sharing",
    isEnabled: true,
  },
  "full-group": {
    activationCode: "1g2h3i",
    googleDriveUrl:
      "https://drive.google.com/drive/folders/1gQTsDj-egjNCg96ooIYPYy5PhphIiM6W?usp=sharing",
    isEnabled: true,
  },
};

const activationCodePattern = /^[A-Za-z0-9_-]{4,128}$/;

export function isNavigationDownloadPackageId(
  value: unknown,
): value is NavigationDownloadPackageId {
  return (
    value === "igo-navigation" ||
    value === "sygic-truck" ||
    value === "full-group"
  );
}

function isGoogleDriveUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "drive.google.com";
  } catch {
    return false;
  }
}

export function getVerifiedDownloadUrl(
  packageId: NavigationDownloadPackageId,
  code: string,
): string | null {
  const access = downloadAccess[packageId];
  const isCodeAssignedToAnotherEnabledPackage = Object.entries(
    downloadAccess,
  ).some(
    ([otherPackageId, otherAccess]) =>
      otherPackageId !== packageId &&
      otherAccess.isEnabled &&
      otherAccess.activationCode === code,
  );

  if (
    !access.isEnabled ||
    isCodeAssignedToAnotherEnabledPackage ||
    !activationCodePattern.test(code) ||
    !activationCodePattern.test(access.activationCode) ||
    code !== access.activationCode ||
    !isGoogleDriveUrl(access.googleDriveUrl)
  ) {
    return null;
  }

  return access.googleDriveUrl;
}

export function isValidActivationCode(value: string): boolean {
  return activationCodePattern.test(value);
}
