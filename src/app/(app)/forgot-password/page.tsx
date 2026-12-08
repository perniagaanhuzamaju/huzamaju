import { AuthCard } from "@/components/app/AuthCard";
import { ForgotPasswordForm } from "@/components/app/AuthForms";

export const metadata = { title: "Lupa kata laluan", robots: { index: false } };

export default function ForgotPassword() {
  return (
    <AuthCard title="Lupa kata laluan" lead="Masukkan e-mel akaun anda. Kami akan hantar pautan untuk menetapkan kata laluan baharu.">
      <ForgotPasswordForm />
    </AuthCard>
  );
}
