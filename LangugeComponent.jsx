import { useContext } from 'react';
import LanguageContext from './LanguageContext';
import Translation from './Translation';

const LangugeComponent = () => {
  const lang = useContext(LanguageContext);
  const text = Translation[lang];

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      style={{ textAlign: 'center', padding: '20px' }}
    >
      <h1>{text.welcome}</h1>
      <p>{text.description}</p>
      <h3>Luuqadda hadda: {lang}</h3>
    </div>
  );
};

export default LangugeComponent;