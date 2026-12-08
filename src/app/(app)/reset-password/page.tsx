import Link from "next/link";
import { AuthCard } from "@/components/app/AuthCard";
import { ResetPasswordForm } from "@/components/app/AuthForms";

export const metadata = { title: "Tetapkan kata laluan baharu", robots: { index: false } };

export default async function ResetPassword({ searchParams }: PageProps<"/reset-password">) {
  const sp = await searchParams;
  const token = typeof sp.token === "string" ? sp.token : "";
  return (
    <AuthCard title="Tetapkan kata laluan baharu" lead="Pilih kata laluan baharu untuk akaun HUZA MAJU anda.">
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <p className="text-sm">
          Pautan tidak lengkap. <Link href="/forgot-password" className="font-semibold underline">Minta pautan baharu</Link>.
        </p>
      )}
    </AuthCard>
  );
}
