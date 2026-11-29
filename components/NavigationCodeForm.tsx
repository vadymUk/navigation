"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormField, getInputClassName } from "@/components/ui/FormField";
import { useLanguage, type Language } from "@/components/LanguageProvider";
import type { NavigationDownloadPackageId } from "@/data/navigation-downloads";

type VerificationState =
  | "idle"
  | "missing"
  | "checking"
  | "success"
  | "invalid"
  | "error";

const messages: Record<
  Language,
  Record<Exclude<VerificationState, "idle">, string>
> = {
  uk: {
    missing: "Введіть код доступу",
    checking: "Перевіряємо код...",
    success: "Код правильний. Завантаження доступне",
    invalid: "Неправильний код. Перевірте введені символи",
    error: "Сталася помилка. Спробуйте ще раз",
  },
  ru: {
    missing: "Введите код доступа",
    checking: "Проверяем код...",
    success: "Код верный. Загрузка доступна",
    invalid: "Неверный код. Проверьте введённые символы",
    error: "Произошла ошибка. Попробуйте ещё раз",
  },
  pl: {
    missing: "Wprowadź kod dostępu",
    checking: "Sprawdzamy kod...",
    success: "Kod jest prawidłowy. Pobieranie jest dostępne",
    invalid: "Nieprawidłowy kod. Sprawdź wprowadzone znaki",
    error: "Wystąpił błąd. Spróbuj ponownie",
  },
};

const visibilityLabels: Record<Language, { show: string; hide: string }> = {
  uk: { show: "Показати код", hide: "Приховати код" },
  ru: { show: "Показать код", hide: "Скрыть код" },
  pl: { show: "Pokaż kod", hide: "Ukryj kod" },
};

function isVerificationResult(
  value: unknown,
): value is { valid: boolean } {
  if (typeof value !== "object" || value === null || !("valid" in value)) {
    return false;
  }

  return typeof value.valid === "boolean";
}

type NavigationCodeFormProps = {
  packageId: NavigationDownloadPackageId;
};

export function NavigationCodeForm({
  packageId,
}: NavigationCodeFormProps) {
  const { language } = useLanguage();
  const [code, setCode] = useState("");
  const [state, setState] = useState<VerificationState>("idle");
  const [isCodeVisible, setIsCodeVisible] = useState(false);

  const handleVerify = async () => {
    if (!code.trim()) {
      setState("missing");
      return;
    }

    setState("checking");

    try {
      const response = await fetch("/api/navigation-downloads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId, code: code.trim() }),
        cache: "no-store",
      });

      const result: unknown = await response.json();
      if (!isVerificationResult(result)) {
        throw new Error("Invalid verification response");
      }

      if (!response.ok) {
        if (response.status === 400 && !result.valid) {
          setState("invalid");
          return;
        }
        throw new Error("Code verification failed");
      }

      if (!result.valid) {
        setState("invalid");
        return;
      }

      setState("success");
    } catch {
      setState("error");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!isSuccessful) {
      event.preventDefault();
      void handleVerify();
    }
  };

  const message =
    state === "idle" ? null : messages[language][state];
  const isSuccessful = state === "success";

  return (
    <div className="mt-auto border-t border-border/70 pt-5">
      <form
        action="/api/navigation-downloads/download"
        method="POST"
        onSubmit={handleSubmit}
        className="space-y-3"
      >
        <input type="hidden" name="packageId" value={packageId} />
        <FormField label="Код доступу" htmlFor={`access-code-${packageId}`}>
          <div className="relative">
            <input
              id={`access-code-${packageId}`}
              name="code"
              type={isCodeVisible ? "text" : "password"}
              autoComplete="off"
              spellCheck={false}
              disabled={state === "checking"}
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setState("idle");
              }}
              className={`${getInputClassName(
                state === "missing" || state === "invalid" || state === "error",
              )} pr-12`}
              placeholder="Введіть код доступу"
              aria-invalid={
                state === "missing" || state === "invalid" || state === "error"
              }
              aria-describedby={`code-status-${packageId}`}
            />
            <button
              type="button"
              onClick={() => setIsCodeVisible((visible) => !visible)}
              className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center rounded-r-xl text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
              aria-label={
                isCodeVisible
                  ? visibilityLabels[language].hide
                  : visibilityLabels[language].show
              }
              aria-pressed={isCodeVisible}
            >
              {isCodeVisible ? (
                <EyeOff size={18} aria-hidden="true" />
              ) : (
                <Eye size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </FormField>

        <div
          id={`code-status-${packageId}`}
          className={`min-h-5 text-sm ${
            state === "success"
              ? "text-emerald-400"
              : state === "missing" || state === "invalid" || state === "error"
                ? "text-red-400"
                : "text-muted"
          }`}
          role="status"
          aria-live="polite"
        >
          {state === "checking" && (
            <LoaderCircle
              size={16}
              className="mr-1.5 inline animate-spin align-[-3px]"
              aria-hidden="true"
            />
          )}
          {state === "success" && (
            <CheckCircle2
              size={16}
              className="mr-1.5 inline align-[-3px]"
              aria-hidden="true"
            />
          )}
          {message}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            type="button"
            variant="secondary"
            className="w-full"
            disabled={state === "checking"}
            onClick={() => void handleVerify()}
          >
            {state === "checking" ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                {messages[language].checking}
              </>
            ) : (
              <>
                <ShieldCheck size={16} />
                Перевірити код
              </>
            )}
          </Button>

          <Button
            type="submit"
            variant={isSuccessful ? "primary" : "outline"}
            className="w-full"
            disabled={!isSuccessful}
          >
            <Download size={16} />
            Завантажити
          </Button>
        </div>
      </form>
    </div>
  );
}
