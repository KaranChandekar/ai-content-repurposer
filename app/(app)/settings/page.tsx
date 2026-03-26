import { BrandVoiceEditor } from "@/components/brand-voice-editor";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-muted-foreground">Configure your brand voice and preferences.</p>
      </div>
      <BrandVoiceEditor />
    </div>
  );
}
