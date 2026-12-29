import { useState, useEffect } from 'react';
import { Smartphone, Download, X } from 'lucide-react';
import './InstallAppPopup.css';

const APK_DOWNLOAD_URL = '/bn-khaldoun.apk';
const DISMISS_KEY = 'bn_khaldoun_install_popup_dismissed';

const InstallAppPopup = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(DISMISS_KEY);
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    sessionStorage.setItem(DISMISS_KEY, '1');
    setVisible(false);
  };

  const handleInstall = () => {
    const link = document.createElement('a');
    link.href = APK_DOWNLOAD_URL;
    link.setAttribute('download', 'bn-khaldoun.apk');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    sessionStorage.setItem(DISMISS_KEY, '1');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="install-popup-overlay" onClick={handleClose} role="dialog" aria-modal="true" aria-labelledby="install-popup-title">
      <div className="install-popup-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="install-popup-close"
          onClick={handleClose}
          aria-label="إغلاق"
        >
          <X size={18} />
        </button>

        <div className="install-popup-icon">
          <Smartphone size={32} />
        </div>

        <h2 id="install-popup-title" className="install-popup-title">
          حمّل تطبيق المدرسة الآن!
        </h2>
        <p className="install-popup-desc">
          تابع أخبار المدرسة، الإشعارات الفورية، الدرجات، الحضور، وكراس الدروس مباشرة من هاتفك عبر تطبيق
          {' '}<strong>المدرسة الابتدائية الخاصة بن خلدون</strong>.
        </p>

        <div className="install-popup-actions">
          <button type="button" className="install-popup-btn-primary" onClick={handleInstall}>
            <Download size={18} />
            <span>نعم، تثبيت التطبيق</span>
          </button>
          <button type="button" className="install-popup-btn-secondary" onClick={handleClose}>
            لاحقاً
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallAppPopup;
