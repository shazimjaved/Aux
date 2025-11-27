import { NotificationSettingsForm } from "@/components/notifications/notification-settings-form";

export default function NotificationsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
        <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">
            Settings
            </h1>
            <p className="text-lg text-muted-foreground">
            Manage your account and notification preferences.
            </p>
        </header>

        <NotificationSettingsForm />
    </div>
  );
}
