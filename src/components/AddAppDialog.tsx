import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface AddAppDialogProps {
  onAppAdded: () => void;
}

export function AddAppDialog({ onAppAdded }: AddAppDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      const id = name.toLowerCase().replace(/\s+/g, "-");
      const res = await fetch("/api/apps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name, description }),
      });
      if (!res.ok) throw new Error("Failed to register app");
      toast({ title: "App registered", description: `${name} has been added to the registry.` });
      setName("");
      setDescription("");
      setOpen(false);
      onAppAdded();
    } catch {
      toast({ title: "Error", description: "Failed to register the app.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
          <Plus className="h-4 w-4" />
          Add App
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Register New App</DialogTitle>
          <DialogDescription>Add a remote micro-frontend to the registry.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="app-name">App Name</Label>
            <Input id="app-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="My Remote App" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="app-desc">Description</Label>
            <Textarea id="app-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What does this app do?" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={loading || !name.trim()}>
            {loading ? "Registering…" : "Register"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
