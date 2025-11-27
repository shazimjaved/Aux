
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, ShieldCheck, Code, Bot, Users, Milestone, Library } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const teamMembers = [
  {
    name: "J. \"Alex\" Sterling",
    role: "Founder & CEO",
    bio: "A former music producer turned tech visionary, Alex founded AUDEX to dismantle the opaque systems of the traditional music industry he experienced firsthand.",
    image: "https://picsum.photos/seed/ceo/400/400",
    imageHint: "male portrait"
  },
  {
    name: "Dr. Evelyn Reed",
    role: "Chief Technology Officer",
    bio: "With a Ph.D. in algorithmic musicology, Evelyn is the architect of the AUX Score, leading the charge in objectively quantifying sonic value.",
    image: "https://picsum.photos/seed/cto/400/400",
    imageHint: "female portrait"
  },
  {
    name: "Kenji Tanaka",
    role: "Head of Product & Design",
    bio: "A master of user experience, Kenji sculpts the futuristic, intuitive interface of AUDEX, ensuring the platform is as beautiful as it is powerful.",
    image: "https://picsum.photos/seed/design/400/400",
    imageHint: "asian male portrait"
  },
   {
    name: "Sofia Reyes",
    role: "Lead Artist & Community Relations",
    bio: "A successful independent artist herself, Sofia champions the needs of creators on the platform, ensuring AUDEX remains a true artist-first ecosystem.",
    image: "https://picsum.photos/seed/community/400/400",
    imageHint: "latina female portrait"
  }
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          <span className="animated-gradient-text">Making Music T.H.A.T.</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          AUDEX and our parent company, IMG, were founded on a single, guiding principle: to make the music industry **T**ransparent, **H**onest, **A**utonomous, and driven by **T**echnology. We are building the meritocracy of sound.
        </p>
      </header>

      <section className="mb-24">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">Our Core Philosophy</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
                We believe the value of music is not subjective—it is a measurable, quantifiable asset. Through tokenization, we empower artists to manage their own publishing and create new forms of value, like NFT albums, ending the reliance on opaque algorithms and industry gatekeepers.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Target className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-bold mb-2">Transparency</h3>
                <p className="text-muted-foreground text-sm">Every trade, royalty, and ownership stake is recorded on a public ledger. No more black boxes.</p>
            </div>
             <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <ShieldCheck className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-bold mb-2">Honesty</h3>
                <p className="text-muted-foreground text-sm">Value is determined by objective data and open market dynamics, not backroom deals. The AUX Score ensures fair valuation.</p>
            </div>
             <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Library className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-bold mb-2">Autonomy</h3>
                <p className="text-muted-foreground text-sm">Artists control their own work, tokenizing their music and managing their digital publishing rights directly.</p>
            </div>
             <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Bot className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-bold mb-2">Technology</h3>
                <p className="text-muted-foreground text-sm">We leverage AI and blockchain to create a fair, efficient, and forward-thinking music economy.</p>
            </div>
        </div>
      </section>

        <Separator className="my-24" />

      <section className="mb-24">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">Meet the Team</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
                We are a collective of music lovers, data scientists, designers, and technologists united by a single mission.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center bg-card/50">
              <CardContent className="p-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4 border-2 border-primary/30"
                  data-ai-hint={member.imageHint}
                />
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="text-sm text-primary font-semibold">{member.role}</p>
                <p className="text-xs text-muted-foreground mt-2">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="my-24" />

       <section>
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">Our Journey</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
                The road to a new music paradigm.
            </p>
        </div>
        <div className="max-w-3xl mx-auto">
            <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 h-full w-0.5 bg-border"></div>

                <div className="space-y-16">
                    {/* Item 1 */}
                    <div className="relative flex items-center">
                        <div className="md:flex-1 md:text-right md:pr-12">
                            <p className="font-bold text-primary pl-12 md:pl-0">2022</p>
                            <h4 className="text-xl font-bold pl-12 md:pl-0">The Idea</h4>
                            <p className="text-sm text-muted-foreground pl-12 md:pl-0">The initial whitepaper for the AUX Score is published, proposing a new model for music valuation.</p>
                        </div>
                        <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary">
                            <Milestone className="h-6 w-6 text-primary icon-glow" />
                        </div>
                        <div className="hidden md:block flex-1 pl-12"></div>
                    </div>

                     {/* Item 2 */}
                    <div className="relative flex items-center">
                        <div className="hidden md:block flex-1 pr-12"></div>
                         <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary">
                            <Users className="h-6 w-6 text-primary icon-glow" />
                        </div>
                        <div className="flex-1 text-left pl-12">
                            <p className="font-bold text-primary">2023</p>
                            <h4 className="text-xl font-bold">Team Formed</h4>
                            <p className="text-sm text-muted-foreground">The core founding team of AUDEX comes together, uniting expertise from music, AI, and finance.</p>
                        </div>
                    </div>

                     {/* Item 3 */}
                    <div className="relative flex items-center">
                         <div className="md:flex-1 md:text-right md:pr-12">
                            <p className="font-bold text-primary pl-12 md:pl-0">2024</p>
                            <h4 className="text-xl font-bold pl-12 md:pl-0">Alpha Launch</h4>
                            <p className="text-sm text-muted-foreground pl-12 md:pl-0">The AUDEX marketplace launches to a private group of artists and collectors. ND Radio begins its first broadcast.</p>
                        </div>
                         <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary">
                            <Target className="h-6 w-6 text-primary icon-glow" />
                        </div>
                        <div className="hidden md:block flex-1 pl-12"></div>
                    </div>

                    {/* Item 4 */}
                     <div className="relative flex items-center">
                        <div className="hidden md:block flex-1 pr-12"></div>
                         <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary">
                            <Code className="h-6 w-6 text-primary icon-glow" />
                        </div>
                        <div className="flex-1 text-left pl-12">
                            <p className="font-bold text-primary">Today</p>
                            <h4 className="text-xl font-bold">Public Beta</h4>
                            <p className="text-sm text-muted-foreground">We open our doors to the world, inviting everyone to participate in the future of music.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
}
