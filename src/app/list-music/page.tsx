import { ListingForm } from '@/components/listing/listing-form';

export default function ListMusicPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 animated-gradient-text">
          Share Your Sound, Get Discovered
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Turn your music into a unique digital collectible on AUDEX. Listing your track not only puts it on the marketplace but also automatically submits it for airplay consideration on our sister station, ND Radio.
        </p>
      </header>
      
      <ListingForm />
    </div>
  );
}
