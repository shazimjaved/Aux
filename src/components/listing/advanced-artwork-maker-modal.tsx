'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ArtworkMakerFormV2 } from '@/components/artwork/artwork-maker-form-v2';
import type { GenerateAlbumArtworkInput } from '@/ai/schemas/artwork';

interface AdvancedArtworkMakerModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onArtworkGenerated: (artworkDataUri: string) => void;
  title?: string;
  artist?: string;
  genre?: string;
}

export function AdvancedArtworkMakerModal({ 
    isOpen, 
    onOpenChange, 
    onArtworkGenerated,
    title,
    artist,
    genre
}: AdvancedArtworkMakerModalProps) {

  const handleArtworkSuccess = (artworkDataUri: string) => {
    onArtworkGenerated(artworkDataUri);
    onOpenChange(false); // Close the modal on success
  };

  const initialData = { title, artist, genre };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold tracking-tighter">Advanced AI Artwork Maker</DialogTitle>
          <DialogDescription>
            Craft the perfect visual identity for your music. Use our advanced AI to generate stunning, unique album covers.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto p-6">
            <ArtworkMakerFormV2 
                onArtworkGenerated={handleArtworkSuccess}
                initialData={initialData}
            />
        </div>
      </DialogContent>
    </Dialog>
  );
}
