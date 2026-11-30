import AuthLayout from "@/components/layout/AuthLayout/AuthLayout";
import LoginForm from "@/components/fragments/Login/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout className="flex min-h-dvh flex-col bg-[#F2F2F2] text-[#303030] lg:h-dvh lg:overflow-hidden">
      <main className="flex flex-1 flex-col p-4 lg:min-h-0 lg:px-[15px] lg:py-[15px]">
        <section className="flex flex-1 flex-col rounded-lg border border-zinc-300 shadow-lg bg-[#FAFDFD] px-4 py-5 sm:px-7 lg:min-h-0 lg:px-[30px] lg:py-[21px]">
          <div
            aria-hidden="true"
            className="h-[190px] w-full shrink-0 rounded-lg bg-[#D2E0FB] sm:h-[240px] lg:h-auto lg:max-h-[260px] lg:min-h-[110px] lg:flex-1"
          />

          <div className="flex flex-1 items-center justify-center pt-4 pb-2">
            <div className="w-full max-w-[400px]">
              <LoginForm />
            </div>
          </div>
        </section>
      </main>
    </AuthLayout>
  );
}
