import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AdminSettings = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Settings</h2>
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Institute Configuration</h3>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div><label className="text-sm font-medium">Institute Name</label><Input className="mt-1" defaultValue="EmergeEd" /></div>
          <div>
            <label className="text-sm font-medium">Logo</label>
            <div className="mt-1 rounded-lg border-2 border-dashed border-border p-6 text-center text-sm text-muted-foreground">Click to upload logo</div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="text-sm font-medium">Primary Color</label><Input className="mt-1" defaultValue="#3B5FE5" type="color" /></div>
            <div><label className="text-sm font-medium">Accent Color</label><Input className="mt-1" defaultValue="#7C4DDB" type="color" /></div>
          </div>
          <div><label className="text-sm font-medium">Contact Email</label><Input className="mt-1" defaultValue="info@emergeed.com" /></div>
          <div><label className="text-sm font-medium">Support Phone</label><Input className="mt-1" defaultValue="+91 98765 43210" /></div>
          <Button>Save Settings</Button>
        </form>
      </div>
    </div>
  </div>
);

export default AdminSettings;
