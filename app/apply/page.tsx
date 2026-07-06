import { getMotorcycles } from "@/lib/api";
import ApplicationWizard from "@/components/kyc/ApplicationWizard";

export const metadata = {
  title: "Apply for a Loan — Tayari Rides Limited",
  description: "Digital KYC loan application for motorcycle financing with Tayari Rides Limited.",
};

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: { motorcycle?: string };
}) {
  const motorcycles = await getMotorcycles();
  const initialMotorcycleId = searchParams.motorcycle;

  return (
    <div className="min-h-screen bg-cloud">
      <div className="bg-purple-deep py-6 px-6 text-center">
        <a href="/" className="text-white font-display font-bold text-lg">
          Tayari Rides
        </a>
      </div>
      <ApplicationWizard motorcycles={motorcycles} initialMotorcycleId={initialMotorcycleId} />
    </div>
  );
}
