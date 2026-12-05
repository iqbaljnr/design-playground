import { PageContainer } from '../components/layout/PageContainer';
import { HeroSpatialRoom } from '../components/home/hero-room';

export function Home() {
  return (
    <PageContainer noTopPadding>
      {/* FULL-EXPERIENCE 5-ACT SPATIAL SCROLL JOURNEY */}
      <section
        aria-label="Spatial Studio Guided Experience"
        className="relative w-full bg-canvas h-[460dvh]"
      >
        <div className="sticky top-0 h-dvh w-full overflow-hidden">
          <HeroSpatialRoom />
        </div>
      </section>
    </PageContainer>
  );
}
