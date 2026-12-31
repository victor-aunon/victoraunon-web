import type { JSX } from 'react';
import type { Dictionary } from 'src/i18n/types';
import ContactChannelAside from './ContactChannelAside';
import ContactHeroHeader from './ContactHeroHeader';
import ContactInquiryForm from './ContactInquiryForm';

interface EditorialContactViewProps {
  readonly copy: Dictionary['contactPage'];
  readonly bookingUrl?: string;
  readonly whatsappNumber?: string;
}

export default function EditorialContactView({
  copy,
  bookingUrl = '',
  whatsappNumber = '',
}: EditorialContactViewProps): JSX.Element {
  return (
    <section className="w-full max-w-6xl mx-auto px-5 md:px-12 py-12 sm:py-16 flex flex-col gap-12">
      <ContactHeroHeader eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7">
          <ContactInquiryForm copy={copy} />
        </div>
        <div className="lg:col-span-5">
          <ContactChannelAside
            copy={copy}
            bookingUrl={bookingUrl}
            whatsappNumber={whatsappNumber}
          />
        </div>
      </div>
    </section>
  );
}
