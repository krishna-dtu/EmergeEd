import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getPayments } from "@/services/paymentService";

const statusColors: Record<string, string> = {
  completed: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  failed: "bg-destructive/10 text-destructive border-destructive/20",
};

const AdminPayments = () => {
  const { data: payments, isLoading, error } = useQuery({
    queryKey: ['payments'],
    queryFn: getPayments,
  });

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold">Payments</h2>
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading payments...</span>
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <p className="text-destructive">Failed to load payments</p>
          </div>
        ) : !payments || payments.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            No payments found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Course</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p: any) => (
                  <tr key={p.id} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 text-sm font-medium">{p.student_name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{p.course_title}</td>
                    <td className="px-6 py-4 text-sm font-medium">₹{p.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {p.payment_date ? new Date(p.payment_date).toLocaleDateString() : 'Pending'}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className={statusColors[p.status]}>
                        {p.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPayments;
