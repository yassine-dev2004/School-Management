import { useState } from 'react';
import { Smartphone, Download, X } from 'lucide-react';
import './InstallAppPopup.css';

const APK_DOWNLOAD_URL = 'https://drive.google.com/drive/folders/1H5vK3hJP4dEipgAwYmd-C8e1lrjsTO62';

const InstallAppPopup = () => {
  const [visible, setVisible] = useState(true);

  const handleClose = () => {
    setVisible(false);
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
        <a
          href={APK_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="install-banner-btn"
          style={{ textDecoration: 'none' }}
        >
          <Download size={16} />
          <span>تثبيت التطبيق (APK)</span>
        </a>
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
