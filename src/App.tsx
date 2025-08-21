import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from './components/Modal';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import './styles/global.css';

const App: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { speak, stop, isSpeaking, isSupported } = useSpeechSynthesis();

  const currentLanguage = i18n.language;
  const isRTL = currentLanguage === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
  }, [isRTL, currentLanguage]);

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      const textToSpeak = t('description');
      const lang = currentLanguage === 'ar' ? 'ar-SA' : 'en-US';
      speak(textToSpeak, lang);
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent, action: () => void) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  return (
    <div className="container">
      <a href="#main-content" className="skip-link">
        {t('accessibility.skipToContent')}
      </a>

      <header className="header">
        <div className="language-switcher">
          <span id="language-selector-label">
            {t('language.switch')}:
          </span>
          <div
            role="group"
            aria-labelledby="language-selector-label"
            className="language-switcher"
          >
            <button
              className={`language-button ${currentLanguage === 'en' ? 'active' : ''}`}
              onClick={() => changeLanguage('en')}
              onKeyDown={(e) => handleKeyDown(e, () => changeLanguage('en'))}
              aria-pressed={currentLanguage === 'en'}
              aria-label={t('language.english')}
              type="button"
            >
              {t('language.english')}
            </button>
            <button
              className={`language-button ${currentLanguage === 'ar' ? 'active' : ''}`}
              onClick={() => changeLanguage('ar')}
              onKeyDown={(e) => handleKeyDown(e, () => changeLanguage('ar'))}
              aria-pressed={currentLanguage === 'ar'}
              aria-label={t('language.arabic')}
              type="button"
            >
              {t('language.arabic')}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="main-content" role="main">
        <h1 className="title">
          {t('title')}
        </h1>

        <p className="description">
          {t('description')}
        </p>

        <div className="button-group" role="group" aria-label="Action buttons">
          <button
            className="button button-primary"
            onClick={openModal}
            onKeyDown={(e) => handleKeyDown(e, openModal)}
            aria-describedby="more-info-desc"
            type="button"
          >
            {t('buttons.moreInfo')}
          </button>
          <span id="more-info-desc" className="sr-only">
            Opens a modal with additional information about this page
          </span>

          {isSupported && (
            <>
              <button
                className="button button-secondary"
                onClick={handleSpeak}
                onKeyDown={(e) => handleKeyDown(e, handleSpeak)}
                aria-describedby="speak-desc"
                aria-pressed={isSpeaking}
                type="button"
              >
                {isSpeaking ? t('buttons.close') : t('buttons.speak')}
              </button>
              <span id="speak-desc" className="sr-only">
                {isSpeaking
                  ? 'Stop reading the main text aloud'
                  : 'Read the main text aloud using text-to-speech'
                }
              </span>
            </>
          )}
        </div>

        {isSpeaking && (
          <div
            role="status"
            aria-live="polite"
            className="sr-only"
            aria-label="Text is being read aloud"
          >
            Reading text aloud...
          </div>
        )}
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={t('modal.title')}
      >
        <p>{t('modal.content')}</p>
      </Modal>


    </div>
  );
};

export default App;