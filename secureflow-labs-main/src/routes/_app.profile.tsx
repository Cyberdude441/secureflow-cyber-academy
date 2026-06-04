import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, PageHeader } from "@/components/dashboard/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/_app/profile")({ component: ProfilePage });

function ProfilePage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [avatarName, setAvatarName] = useState<string | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  function handleAvatarUpload() {
    fileInputRef.current?.click();
  }

  function handleRemoveAvatar() {
    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }
    setAvatarPreview(null);
    setAvatarName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    toast.success("Profile picture removed");
  }

  function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose a PNG or JPG image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Avatar must be 2MB or smaller.");
      event.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview((current) => {
      if (current) URL.revokeObjectURL(current);
      return previewUrl;
    });
    setAvatarName(file.name);
    toast.success(`Selected ${file.name}`);
  }

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  return (
    <div className="mx-auto max-w-4xl page-profile">
      <Breadcrumbs items={[{ label: "Home", to: "/dashboard" }, { label: "Profile" }]} />
      <PageHeader
        title="Profile"
        description="Manage your personal information and account settings."
      />

      <Card className="radius-soft border-border/70 bg-card/85 shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Personal details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              {avatarPreview && <AvatarImage src={avatarPreview} alt="Profile avatar preview" />}
              <AvatarFallback className="bg-primary/20 text-primary text-lg">AM</AvatarFallback>
            </Avatar>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={handleAvatarChange}
              />
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" type="button" onClick={handleAvatarUpload}>
                  <Upload className="mr-1.5 h-3.5 w-3.5" /> Upload new avatar
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={handleRemoveAvatar}
                  disabled={!avatarPreview}
                >
                  Remove picture
                </Button>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">PNG or JPG, up to 2MB.</p>
              {avatarName && (
                <p className="mt-1 text-xs text-foreground">Selected file: {avatarName}</p>
              )}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Full name</Label>
              <Input defaultValue="Alex Morgan" />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input defaultValue="alex@secureflow.io" />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label>Website</Label>
              <Input defaultValue="https://alexmorgan.dev" />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label>Bio</Label>
              <Textarea
                rows={4}
                defaultValue="Staff engineer building developer tools. Currently learning secure coding patterns the hard way."
              />
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => toast.success("Profile updated")}>Save changes</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-4 radius-angled border-border/70 bg-card/85 shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Account settings</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-border/60">
          {[
            { t: "Email notifications", d: "Get notified about activity in your workspace." },
            {
              t: "Two-factor authentication",
              d: "Add an extra layer of security to your account.",
            },
            { t: "Public profile", d: "Allow others to view your profile and activity." },
          ].map((s, i) => (
            <div key={i} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
              <div>
                <p className="text-sm font-medium">{s.t}</p>
                <p className="text-xs text-muted-foreground">{s.d}</p>
              </div>
              <Switch defaultChecked={i !== 2} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
