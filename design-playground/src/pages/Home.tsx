import { PageContainer } from '../components/layout/PageContainer';
import { HeroSpatialRoom } from '../components/home/hero-room';

export function Home() {
  return (
    <PageContainer noTopPadding>
      {/* FULL-EXPERIENCE 6-ACT SPATIAL SCROLL JOURNEY (NO DISCONNECTED SECTIONS) */}
      <section
        aria-label="Spatial Studio Guided Experience"
        className="relative w-full bg-canvas h-[540dvh]"
      >
        <div className="sticky top-0 h-dvh w-full overflow-hidden">
          <HeroSpatialRoom />
        </div>
      </section>
    </PageContainer>
  );
}
