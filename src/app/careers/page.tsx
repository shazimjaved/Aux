
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, Code, Palette, Handshake } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const jobOpenings = [
  {
    title: 'Senior Blockchain Engineer',
    department: 'Engineering',
    location: 'Remote',
    description: 'Design and implement the next generation of our decentralized asset ledger and royalty distribution systems.',
    icon: Code,
  },
  {
    title: 'AI/ML Researcher (Music Information Retrieval)',
    department: 'AI & Data Science',
    location: 'Remote',
    description: 'Enhance and expand the AUX Scoring algorithm, focusing on sonic analysis and predictive market modeling.',
    icon: BrainCircuit,
  },
  {
    title: 'UX/UI Designer',
    department: 'Product & Design',
    location: 'Remote',
    description: 'Craft intuitive and visually stunning interfaces that define the future of music interaction and trading.',
    icon: Palette,
  },
  {
    title: 'Artist & Label Partnerships Manager',
    department: 'Business Development',
    location: 'Remote',
    description: 'Onboard the next wave of talent to the AUDEX platform, building relationships with artists, managers, and labels.',
    icon: Handshake,
  },
];

const companyValues = [
    { title: "Radical Transparency", description: "We believe in open systems and clear communication. No black boxes." },
    { title: "Meritocracy of Ideas", description: "The best idea wins, regardless of who it comes from. We value data and debate over hierarchy." },
    { title: "Creator-Obsessed", description: "Our primary customer is the artist. If they succeed, we all succeed." },
    { title: "Build for the Future", description: "We are not iterating on the old system; we are building a new one from first principles." },
];

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          <span className="animated-gradient-text">Build the Future of Music</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          We are a team of pioneers, rebels, and music lovers on a mission to create a fairer, more transparent music industry. If you are passionate about building what's next, we want to hear from you.
        </p>
      </header>

      <section className="mb-24">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">Why Work With Us?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
                <Card key={index} className="bg-card/50 border-border/50">
                    <CardHeader>
                        <CardTitle className="text-xl">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </section>

       <Separator className="my-24" />

      <section>
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">Open Positions</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
                Find your role in the new music economy. All positions are fully remote.
            </p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {jobOpenings.map((job) => (
            <Card key={job.title} className="hover:border-primary/50 transition-colors animated-gradient-border-on-hover">
              <div className="p-6 grid grid-cols-1 sm:grid-cols-6 gap-6 items-center">
                 <div className="sm:col-span-2 flex items-center gap-4">
                    <job.icon className="h-10 w-10 text-primary icon-glow flex-shrink-0" />
                    <div>
                        <p className="font-semibold text-primary">{job.department}</p>
                        <p className="text-xs text-muted-foreground">{job.location}</p>
                    </div>
                </div>
                <div className="sm:col-span-3">
                  <h3 className="text-xl font-bold">{job.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{job.description}</p>
                </div>
                <div className="sm:col-span-1 text-left sm:text-right">
                    <Button variant="outline" asChild>
                        <a href="mailto:careers@audex.fm">
                            Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                    </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
         <div className="text-center mt-16">
            <p className="text-muted-foreground">Don't see your perfect role?</p>
            <Button variant="link" asChild className="text-lg">
                <a href="mailto:careers@audex.fm?subject=General%20Inquiry">Contact us for general inquiries</a>
            </Button>
        </div>
      </section>
    </div>
  );
}
