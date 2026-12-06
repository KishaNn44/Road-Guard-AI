import UploadHeader from "../../components/upload/UploadHeader";
import ImageUploader from "../../components/upload/ImageUploader";
import ImagePreview from "../../components/upload/ImagePreview";
import DetectionPanel from "../../components/upload/DetectionPanel";
import SupportedFiles from "../../components/upload/SupportedFiles";
import LiveAccidentMonitor from "../../components/upload/LiveAccidentMonitor";

export default function UploadPage() {
  return (
    <div className="space-y-8">

      <UploadHeader />

      <LiveAccidentMonitor />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <ImageUploader />
        <ImagePreview />
      </div>

      <SupportedFiles />

      <DetectionPanel />

    </div>
  );
}