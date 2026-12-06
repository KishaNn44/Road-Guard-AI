import ModelSettings from "../../components/settings/ModelSettings";
import DetectionSettings from "../../components/settings/DetectionSettings";
import SystemSettings from "../../components/settings/SystemSettings";
import NotificationSettings from "../../components/settings/NotificationSettings";
import SaveSettings from "../../components/settings/SaveSettings";

export default function Settings() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          Settings
        </h1>

        <p className="text-gray-400 mt-2">
          Configure the AI Road Damage Detection System.
        </p>
      </div>

      {/* Top Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ModelSettings />
        <DetectionSettings />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SystemSettings />
        <NotificationSettings />
      </div>

      {/* Bottom */}
      <SaveSettings />

    </div>
  );
}