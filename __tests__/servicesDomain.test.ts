import { describe, expect, it } from 'vite-plus/test';
import {
  isAvailabilityPulsing,
  isValidEmail,
  resolveBookingUrl,
  validateServicesViewModel,
} from 'src/features/services/domain/servicesValidation';
import {
  ServicesDomainError,
  type AvailabilityStatus,
  type ServicesViewModel,
} from 'src/features/services/domain/servicesTypes';
import { SERVICES_CATALOG_BASE } from 'src/features/services/infrastructure/servicesCatalogData';

describe('servicesValidation — domain invariants', () => {
  it('validates the baseline Atelier Digital services catalog cleanly', () => {
    const validated = validateServicesViewModel(SERVICES_CATALOG_BASE);
    expect(validated.pillars).toHaveLength(3);
    expect(validated.modalities).toHaveLength(4);
    expect(validated.executionSteps).toHaveLength(4);
    expect(validated.fitGroups).toHaveLength(2);
    expect(validated.faqs).toHaveLength(5);
    expect(validated.contactProfile.bookingUrl).toBe('/contacto');
    expect(validated.contactProfile.bookingIsExternal).toBe(false);
  });

  it('validates email format strictly', () => {
    expect(isValidEmail('hola@victoraunon.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
    expect(isValidEmail('foo@bar')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  it('resolves booking URLs safely and rejects unsafe schemes with /contacto fallback', () => {
    expect(resolveBookingUrl(undefined)).toEqual({ url: '/contacto', isExternal: false });
    expect(resolveBookingUrl('')).toEqual({ url: '/contacto', isExternal: false });
    expect(resolveBookingUrl('/contacto')).toEqual({ url: '/contacto', isExternal: false });
    expect(resolveBookingUrl('https://cal.com/victoraunon/20min')).toEqual({
      url: 'https://cal.com/victoraunon/20min',
      isExternal: true,
    });
    expect(resolveBookingUrl('javascript:alert(1)')).toEqual({
      url: '/contacto',
      isExternal: false,
    });
    expect(resolveBookingUrl('data:text/html,<script>alert(1)</script>')).toEqual({
      url: '/contacto',
      isExternal: false,
    });
    expect(resolveBookingUrl('http://insecure.example.com')).toEqual({
      url: '/contacto',
      isExternal: false,
    });
    expect(resolveBookingUrl('//evil.example.com')).toEqual({
      url: '/contacto',
      isExternal: false,
    });
  });

  it('disables availability pulse only when status is completo', () => {
    expect(isAvailabilityPulsing('disponible')).toBe(true);
    expect(isAvailabilityPulsing('limitado')).toBe(true);
    expect(isAvailabilityPulsing('completo')).toBe(false);
  });

  it('rejects invalid availability enum values', () => {
    const badCatalog: ServicesViewModel = {
      ...SERVICES_CATALOG_BASE,
      availability: {
        ...SERVICES_CATALOG_BASE.availability,
        status: 'pausado' as AvailabilityStatus,
      },
    };
    expect(() => validateServicesViewModel(badCatalog)).toThrow(ServicesDomainError);
  });

  it('rejects broken cardinalities and multiple featured modalities', () => {
    const twoPillars: ServicesViewModel = {
      ...SERVICES_CATALOG_BASE,
      pillars: SERVICES_CATALOG_BASE.pillars.slice(0, 2),
    };
    expect(() => validateServicesViewModel(twoPillars)).toThrow(/3 pillars/);

    const twoFeatured: ServicesViewModel = {
      ...SERVICES_CATALOG_BASE,
      modalities: SERVICES_CATALOG_BASE.modalities.map((m, idx) => ({
        ...m,
        featured: idx < 2,
      })),
    };
    expect(() => validateServicesViewModel(twoFeatured)).toThrow(/At most one modality/);

    const badEmail: ServicesViewModel = {
      ...SERVICES_CATALOG_BASE,
      contactProfile: {
        ...SERVICES_CATALOG_BASE.contactProfile,
        email: 'not-an-email',
      },
    };
    expect(() => validateServicesViewModel(badEmail)).toThrow(/Invalid official contact email/);
  });

  it('strips unsafe authorPortraitUrl while keeping valid contact profile', () => {
    const withUnsafePortrait: ServicesViewModel = {
      ...SERVICES_CATALOG_BASE,
      contactProfile: {
        ...SERVICES_CATALOG_BASE.contactProfile,
        authorPortraitUrl: 'javascript:alert(1)',
      },
    };
    const validated = validateServicesViewModel(withUnsafePortrait);
    expect(validated.contactProfile.authorPortraitUrl).toBeUndefined();
  });
});
