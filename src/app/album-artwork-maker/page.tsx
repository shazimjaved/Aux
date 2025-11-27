import { ArtworkMakerFormV2 } from '@/components/artwork/artwork-maker-form-v2';

export default function AlbumArtworkMakerPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 animated-gradient-text">
          AI Album Artwork Maker
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Craft the perfect visual identity for your music. Use our advanced AI to generate stunning, unique album covers in a few easy steps.
        </p>
      </header>
      
      <ArtworkMakerFormV2 />
    </div>
  );
}
