import { useState } from 'react';
import { Smartphone, Download, X } from 'lucide-react';
import './InstallAppPopup.css';

const APK_DOWNLOAD_URL = '/bn-khaldoun.apk';

const InstallAppPopup = () => {
  const [visible, setVisible] = useState(true);

  const handleClose = () => {
    setVisible(false);
  };

  const handleInstall = () => {
    const link = document.createElement('a');
    link.href = APK_DOWNLOAD_URL;
    link.setAttribute('download', 'bn-khaldoun.apk');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!visible) return null;

  return (
    <div className="install-banner" role="region" aria-label="تثبيت تطبيق المدرسة">
      <div className="install-banner-content">
        <div className="install-banner-icon">
          <Smartphone size={22} />
        </div>
        <div className="install-banner-text">
          <strong>تطبيق المدرسة الابتدائية الخاصة بن خلدون</strong>
          <span>احصل على الإشعارات الفورية وتابع الدرجات والحضور من هاتفك</span>
        </div>
      </div>

      <div className="install-banner-actions">
        <button type="button" className="install-banner-btn" onClick={handleInstall}>
          <Download size={16} />
          <span>تثبيت التطبيق (APK)</span>
        </button>
        <button
          type="button"
          className="install-banner-close"
          onClick={handleClose}
          aria-label="إغلاق"
          title="إغلاق"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default InstallAppPopup;
