import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const AdminContent = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Content Manager</h2>
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Hero Section</h3>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div><label className="text-sm font-medium">Headline</label><Input className="mt-1" defaultValue="Your Journey to Academic Excellence Starts Here" /></div>
          <div><label className="text-sm font-medium">Tagline</label><Textarea className="mt-1" rows={2} defaultValue="Expert faculty, structured learning paths, and personalized mentorship." /></div>
          <Button>Update Hero</Button>
        </form>
      </div>
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Contact Information</h3>
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <div><label className="text-sm font-medium">Email</label><Input className="mt-1" defaultValue="info@emergeed.com" /></div>
          <div><label className="text-sm font-medium">Phone</label><Input className="mt-1" defaultValue="+91 98765 43210" /></div>
          <div className="sm:col-span-2"><label className="text-sm font-medium">Address</label><Input className="mt-1" defaultValue="123 Education Lane, New Delhi, India" /></div>
          <div className="sm:col-span-2"><Button>Update Contact</Button></div>
        </form>
      </div>
    </div>
  </div>
);

export default AdminContent;
