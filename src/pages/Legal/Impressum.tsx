import { useTranslation } from 'react-i18next';
import { contactInfo } from '../../data/contactInfo';
import { Card, HeroSection, PageContainer, PageRoot, Section } from '../shared/styles/PagePrimitives.styles';

const Impressum: React.FC = () => {
  const { t } = useTranslation();

  return (
    <PageRoot>
      <PageContainer>
        <HeroSection>
          <h1>{t('legal.impressum.h1')}</h1>
          <p>{t('legal.impressum.subtitle')}</p>
        </HeroSection>
        <Section>
          <Card>
            <p>{contactInfo.brandName} – {t('legal.impressum.status')}</p>
            <p>{contactInfo.founderName}</p>
            <p>{contactInfo.addressLine.replace(/^,\s*/, '')}, Deutschland</p>
            <p>{t('legal.impressum.emailLabel')}: <a href={contactInfo.emailHref}>{contactInfo.email}</a></p>
            <p>{t('legal.impressum.phoneLabel')}: <a href={contactInfo.phoneHref}>{contactInfo.phone}</a></p>
          </Card>
        </Section>
      </PageContainer>
    </PageRoot>
  );
};

export default Impressum;
