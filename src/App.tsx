import {
  Component,
  ErrorInfo,
  lazy,
  ReactNode,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { MotionConfig } from 'framer-motion';
import { COLLECTIONS, GARMENTS } from './data/catalog';
import { CategoryId, GarmentProduct } from './types/fashion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionsSection } from './components/CollectionsSection';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';

const SignatureEditorialSection = lazy(() =>
  import('./components/SignatureEditorialSection').then((m) => ({
    default: m.SignatureEditorialSection,
  }))
);
const OurStorySection = lazy(() =>
  import('./components/OurStorySection').then((m) => ({ default: m.OurStorySection }))
);
const ProductDetailOverlay = lazy(() =>
  import('./components/ProductDetailOverlay').then((m) => ({
    default: m.ProductDetailOverlay,
  }))
);
const SavedLookbookDrawer = lazy(() =>
  import('./components/SavedLookbookDrawer').then((m) => ({
    default: m.SavedLookbookDrawer,
  }))
);
const SocialHub = lazy(() =>
  import('./components/SocialHub').then((m) => ({ default: m.SocialHub }))
);

function isSocialPath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/social';
}

function DeferredBelowFold({
  children,
  forceMount,
}: {
  children: ReactNode;
  forceMount: boolean;
}) {
  const [visible, setVisible] = useState(forceMount);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (forceMount) setVisible(true);
  }, [forceMount]);

  useEffect(() => {
    if (visible) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '320px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  return (
    <div ref={sentinelRef}>
      {visible ? children : <div className="h-40 bg-[#F5F0E8]" aria-hidden="true" />}
    </div>
  );
}

class BoutiqueErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('THE AURA render boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F0E8] px-6 text-center text-[#29231F]">
          <p className="font-serif text-3xl">THE AURA Boutique Display Interrupted</p>
          <p className="mt-2 max-w-md text-xs text-[#7A6E63]">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 bg-[#332820] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0E8]"
          >
            Reload Boutique
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all' | 'new-arrivals'>('all');
  const [activeGarment, setActiveGarment] = useState<GarmentProduct | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('the_aura_saved_lookbook');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [isSocialRoute, setIsSocialRoute] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isSocialPath(window.location.pathname) : false
  );
  const [forceMountBelow, setForceMountBelow] = useState(false);
  const savedScrollY = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem('the_aura_saved_lookbook', JSON.stringify(savedIds));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [savedIds]);

  useEffect(() => {
    const onPopState = () => {
      const social = isSocialPath(window.location.pathname);
      setIsSocialRoute(social);
      if (social) setActiveGarment(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = isSocialRoute
      ? 'THE AURA | Official Social Hub'
      : activeGarment
        ? `${activeGarment.name} | THE AURA`
        : "THE AURA | Women's Fashion Boutique";
  }, [isSocialRoute, activeGarment]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const savedGarments = useMemo(
    () => GARMENTS.filter((g) => savedIds.includes(g.id)),
    [savedIds]
  );

  const featuredSignatureGarment = useMemo(
    () => GARMENTS.find((g) => g.id === 'AUR-SR-01') ?? GARMENTS[0],
    []
  );

  const navigateToSocial = () => {
    setActiveGarment(null);
    setSavedDrawerOpen(false);
    if (!isSocialPath(window.location.pathname)) {
      window.history.pushState({}, '', '/social');
    }
    setIsSocialRoute(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateBackHome = () => {
    if (isSocialPath(window.location.pathname)) {
      window.history.pushState({}, '', '/');
    }
    setIsSocialRoute(false);
    setActiveGarment(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openGarmentDetail = (garment: GarmentProduct) => {
    if (!activeGarment) {
      savedScrollY.current = window.scrollY;
    }
    setActiveGarment(garment);
    document.documentElement.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeGarmentDetail = () => {
    setActiveGarment(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedScrollY.current, behavior: 'auto' });
    });
  };

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'signature-edit' || sectionId === 'our-story') {
      setForceMountBelow(true);
    }

    const executeScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    if (isSocialRoute) {
      window.history.pushState({}, '', '/');
      setIsSocialRoute(false);
      setActiveGarment(null);
      setTimeout(executeScroll, 90);
    } else if (activeGarment) {
      setActiveGarment(null);
      setTimeout(executeScroll, 90);
    } else {
      setTimeout(executeScroll, 40);
    }
  };

  const handleSelectCollection = (category: CategoryId) => {
    setActiveCategory(category);
    scrollToSection('new-arrivals');
  };

  return (
    <BoutiqueErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#F5F0E8] text-[#29231F]">
          <Navbar
            onNavigate={scrollToSection}
            onOpenSocial={navigateToSocial}
            onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
            savedCount={savedIds.length}
            inDetailView={Boolean(activeGarment)}
            inSocialView={isSocialRoute}
          />

          {isSocialRoute ? (
            <main>
              <Suspense
                fallback={
                  <div className="flex min-h-screen items-center justify-center bg-[#F5F0E8] pt-24">
                    <span className="text-[11px] uppercase tracking-[0.26em] text-[#7A6E63]">
                      Loading Social Hub...
                    </span>
                  </div>
                }
              >
                <SocialHub onBackToBoutique={navigateBackHome} />
              </Suspense>
            </main>
          ) : activeGarment ? (
            <main>
              <Suspense
                fallback={
                  <div className="flex min-h-screen items-center justify-center bg-[#F5F0E8] pt-24">
                    <span className="text-[11px] uppercase tracking-[0.26em] text-[#7A6E63]">
                      Loading Garment View...
                    </span>
                  </div>
                }
              >
                <ProductDetailOverlay
                  garment={activeGarment}
                  allGarments={GARMENTS}
                  isSaved={savedIds.includes(activeGarment.id)}
                  onToggleSave={toggleSave}
                  onClose={closeGarmentDetail}
                  onSelectGarment={openGarmentDetail}
                  onOpenSocial={navigateToSocial}
                />
              </Suspense>
            </main>
          ) : (
            <main>
              <HeroSection
                onExplore={() => scrollToSection('collections')}
                onViewSignature={() => scrollToSection('signature-edit')}
              />

              <CollectionsSection
                collections={COLLECTIONS}
                onSelectCollection={handleSelectCollection}
              />

              <CatalogSection
                garments={GARMENTS}
                collections={COLLECTIONS}
                activeCategory={activeCategory}
                onChangeCategory={setActiveCategory}
                onSelectGarment={openGarmentDetail}
                savedIds={savedIds}
                onToggleSave={toggleSave}
              />

              <DeferredBelowFold forceMount={forceMountBelow}>
                <Suspense fallback={null}>
                  <SignatureEditorialSection
                    featuredGarment={featuredSignatureGarment}
                    onExploreSarees={() => handleSelectCollection('sarees')}
                    onInspectFeatured={openGarmentDetail}
                  />
                  <OurStorySection />
                </Suspense>
              </DeferredBelowFold>
            </main>
          )}

          {!isSocialRoute && (
            <Footer
              onNavigate={scrollToSection}
              onSelectCollection={handleSelectCollection}
              onOpenSocial={navigateToSocial}
            />
          )}

          <Suspense fallback={null}>
            <SavedLookbookDrawer
              open={savedDrawerOpen}
              savedGarments={savedGarments}
              onClose={() => setSavedDrawerOpen(false)}
              onSelectGarment={openGarmentDetail}
              onRemoveGarment={toggleSave}
              onOpenSocial={navigateToSocial}
            />
          </Suspense>
        </div>
      </MotionConfig>
    </BoutiqueErrorBoundary>
  );
}

export default App;
