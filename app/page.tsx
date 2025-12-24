import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { 
  Phone, 
  CheckCircle2, 
  Shield, 
  DollarSign, 
  Heart, 
  Users, 
  Award, 
  Building2, 
  Wrench, 
  ClipboardCheck, 
  ArrowRight, 
  Sparkles, 
  MapPin, 
  Home as HomeIcon,
  Star,
  Menu,
  Hammer,
  CloudRain,
  Timer,
  ThumbsUp
} from "lucide-react"
import { 
  FadeIn, 
  SlideUp, 
  ScaleIn, 
  StaggerContainer, 
  StaggerItem, 
  HoverCard, 
  TextReveal, 
  Typewriter,
  Counter,
  Float,
  BlurIn,
  MagneticButton,
  GradientText,
  Pulse
} from "@/components/ui/motion"
import Link from "next/link"

// Animated Google Rating Component
function GoogleRating() {
  return (
    <div className="flex items-center gap-3 bg-background/80 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border">
      <div className="flex items-center gap-1">
        {/* Google G Logo */}
        <svg viewBox="0 0 24 24" className="size-6" fill="none">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        <span className="font-semibold text-sm">Google</span>
      </div>
      <div className="h-6 w-px bg-border" />
      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className="size-4 fill-yellow-400 text-yellow-400 animate-pulse" 
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
        <span className="text-xs text-muted-foreground">5.0 Rating</span>
      </div>
    </div>
  )
}

// Parallax Hero Image Section
function ParallaxHeroSection() {
  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(/roofing-hero.jpg)',
          backgroundAttachment: 'fixed'
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <SlideUp>
          <Badge variant="secondary" className="mb-6 text-sm gap-2 bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <Hammer className="size-3" />
            Professional Roofing Services
          </Badge>
        </SlideUp>
        
        <ScaleIn delay={0.2}>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-4xl">
            Quality Roofing You Can <span className="text-primary">Trust</span>
          </h2>
        </ScaleIn>
        
        <BlurIn delay={0.4}>
          <p className="text-xl text-white/80 mb-8 max-w-2xl">
            From repairs to complete replacements, we deliver exceptional craftsmanship backed by years of experience
          </p>
        </BlurIn>
        
        <SlideUp delay={0.6}>
          <div className="flex flex-col sm:flex-row gap-4">
            <MagneticButton>
              <Button size="lg" className="text-base px-8 py-6 group" asChild>
                <Link href="#contact">
                  Request a Consultation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </MagneticButton>
            <Button variant="outline" size="lg" className="text-base px-8 py-6 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20" asChild>
              <a href="tel:7085169180">
                <Phone className="size-4" />
                Call Now
              </a>
            </Button>
          </div>
        </SlideUp>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="size-8 sm:size-10 rounded-lg bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center shadow-lg shadow-red-900/30 group-hover:shadow-red-900/50 transition-shadow">
                <HomeIcon className="size-4 sm:size-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-sm sm:text-lg leading-tight tracking-tight">
                  <span className="text-red-500">Amaro's</span>
                </div>
                <div className="text-[10px] sm:text-xs text-muted-foreground font-medium tracking-wide">Roofing Services</div>
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
              <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
              <Link href="#why-us" className="text-sm font-medium hover:text-primary transition-colors">Why Us</Link>
              <Link href="#faq" className="text-sm font-medium hover:text-primary transition-colors">FAQ</Link>
            </nav>
            
            {/* CTA */}
            <div className="flex items-center gap-4">
              <a href="tel:7085169180" className="hidden sm:flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
                <Phone className="size-4" />
                (708) 516-9180
              </a>
              <Button size="sm" className="hidden sm:flex" asChild>
                <Link href="#contact">Get Free Quote</Link>
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="size-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Float duration={6} distance={20} className="absolute top-20 left-10 opacity-20">
            <div className="size-72 rounded-full bg-primary/30 blur-3xl" />
          </Float>
          <Float duration={8} distance={15} className="absolute bottom-20 right-10 opacity-20">
            <div className="size-96 rounded-full bg-accent/30 blur-3xl" />
          </Float>
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Google Rating */}
              <SlideUp delay={0.05}>
                <GoogleRating />
              </SlideUp>
              
              <SlideUp delay={0.1}>
                <Badge variant="secondary" className="text-sm gap-2">
                  <Sparkles className="size-3" />
                  Chicago's Trusted Roofers
                </Badge>
              </SlideUp>
              
              <div>
                <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  <TextReveal text="Expert Roofing" delay={0.2} charDelay={0.04} />
                  <br />
                  <span className="text-primary">
                    <TextReveal text="Services" delay={0.8} charDelay={0.05} />
                  </span>
                </h1>
              </div>

              <BlurIn delay={1.2}>
                <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl max-w-2xl">
                  <Typewriter 
                    text="Professional roofing installation, repair, and replacement services. Quality craftsmanship, honest pricing, and exceptional customer service for residential and commercial properties."
                    delay={1.5}
                    speed={20}
                    cursor={false}
                  />
                </p>
              </BlurIn>
              
              {/* CTAs */}
              <SlideUp delay={2.5}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <MagneticButton>
                    <Button size="lg" className="w-full sm:w-auto text-base px-8 py-6 group" asChild>
                      <Link href="#contact">
                        Get Free Quote
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </MagneticButton>
                  <a 
                    href="tel:7085169180" 
                    className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium group"
                  >
                    <Pulse>
                      <Phone className="size-5" />
                    </Pulse>
                    <span className="text-lg">(708) 516-9180</span>
                  </a>
                </div>
              </SlideUp>

              {/* Trust Indicators */}
              <StaggerContainer delay={2.8} staggerDelay={0.15} className="flex flex-wrap gap-6 pt-4">
                {[
                  "Licensed & Insured",
                  "Free Estimates", 
                  "Quality Guaranteed"
                ].map((item, i) => (
                  <StaggerItem key={i}>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="size-4 text-primary" />
                      <span>{item}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:pl-8" id="contact">
              <ScaleIn delay={0.6}>
                <Card className="w-full shadow-2xl border-muted/60 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
                  <CardHeader>
                    <CardTitle className="text-2xl">Request a Free Quote</CardTitle>
                    <CardDescription>
                      Get a free, no-obligation estimate for your roofing project. We'll respond within 24 hours.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="(708) 516-9180"
                        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="address" className="text-sm font-medium">
                        Property Address
                      </label>
                      <input
                        id="address"
                        type="text"
                        placeholder="Your property address"
                        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Project Details
                      </label>
                      <textarea
                        id="message"
                        placeholder="Tell us about your roofing needs..."
                        rows={4}
                        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none transition-all"
                      />
                    </div>
                    <MagneticButton className="w-full">
                      <Button className="w-full transition-all active:scale-[0.98]" size="lg">
                        Get Free Quote
                        <ArrowRight className="size-4" />
                      </Button>
                    </MagneticButton>
                    <p className="text-xs text-muted-foreground text-center">
                      By submitting, you agree to be contacted about your project.
                    </p>
                  </CardContent>
                </Card>
              </ScaleIn>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Parallax Image Section */}
      <ParallaxHeroSection />

      <Separator />

      {/* Social Proof / Stats Section */}
      <section id="projects" className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SlideUp>
            <div className="text-center space-y-4 mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Trusted by <GradientText>Chicago Homeowners</GradientText>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We've built our reputation on quality work, honest pricing, and exceptional customer service.
              </p>
            </div>
          </SlideUp>

          <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.15}>
            {[
              { icon: Building2, title: "500+", desc: "Roofs Completed" },
              { icon: Award, title: "5.0", desc: "Google Rating" },
              { icon: Timer, title: "24hr", desc: "Response Time" },
              { icon: ThumbsUp, title: "100%", desc: "Satisfaction Rate" }
            ].map((item, i) => (
              <StaggerItem key={i}>
                <HoverCard className="h-full">
                  <Card className="text-center h-full hover:border-primary/50 hover:shadow-lg transition-all duration-300 group">
                    <CardContent className="pt-6">
                      <div className="relative mx-auto mb-4 size-16 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full bg-primary/10 group-hover:scale-110 transition-transform duration-300" />
                        <item.icon className="size-8 text-primary relative z-10" />
                      </div>
                      <CardTitle className="text-3xl mb-2 text-primary">{item.title}</CardTitle>
                      <CardDescription className="text-base">{item.desc}</CardDescription>
                    </CardContent>
                  </Card>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Key Metrics with Counter Animation */}
          <StaggerContainer className="mt-16 grid gap-8 sm:grid-cols-3" staggerDelay={0.2}>
            <StaggerItem className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">
                <Counter from={0} to={15} duration={2} suffix="+" />
              </div>
              <div className="text-muted-foreground text-lg">Years Experience</div>
            </StaggerItem>
            <StaggerItem className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">
                <Counter from={0} to={500} duration={2.5} suffix="+" />
              </div>
              <div className="text-muted-foreground text-lg">Happy Customers</div>
            </StaggerItem>
            <StaggerItem className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">Chicago</div>
              <div className="text-muted-foreground text-lg">& Surrounding Areas</div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      <Separator />

      {/* Core Services Section */}
      <section id="services" className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24 bg-muted/30 relative overflow-hidden">
        <Float duration={10} distance={30} className="absolute -top-20 -right-20 opacity-10">
          <div className="size-[400px] rounded-full bg-primary blur-3xl" />
        </Float>
        
        <div className="mx-auto max-w-7xl relative z-10">
          <SlideUp>
            <div className="text-center space-y-4 mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Our Roofing Services
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Complete roofing solutions for residential and commercial properties
              </p>
            </div>
          </SlideUp>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
            {[
              { icon: Hammer, title: "Roof Installation", desc: "Expert installation of new roofing systems using premium materials and proven techniques for lasting protection" },
              { icon: Wrench, title: "Roof Repair", desc: "Fast, reliable repairs for leaks, storm damage, missing shingles, and all types of roofing issues" },
              { icon: Building2, title: "Roof Replacement", desc: "Complete tear-off and replacement services when your roof has reached the end of its lifespan" },
              { icon: CloudRain, title: "Storm Damage", desc: "Emergency response and insurance claim assistance for hail, wind, and severe weather damage" },
              { icon: ClipboardCheck, title: "Roof Inspection", desc: "Thorough inspections to assess condition, identify problems, and provide honest recommendations" },
              { icon: HomeIcon, title: "Residential Roofing", desc: "Protecting Chicago homes with quality shingle, flat, and specialty roofing solutions" }
            ].map((service, index) => (
              <StaggerItem key={index}>
                <HoverCard className="h-full">
                  <Card className="h-full hover:shadow-xl hover:border-primary/40 transition-all duration-300 group overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <CardHeader className="relative z-10">
                      <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <service.icon className="size-6 text-primary" />
                      </div>
                      <CardTitle className="group-hover:text-primary transition-colors">{service.title}</CardTitle>
                      <CardDescription className="text-base">{service.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Roofing Materials */}
          <SlideUp delay={0.3}>
            <div className="mt-12 p-8 bg-background rounded-2xl border">
              <h3 className="text-xl font-bold mb-4 text-center">Roofing Materials We Work With</h3>
              <p className="text-muted-foreground text-center mb-6">
                We install and repair all major roofing systems:
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "Asphalt Shingles",
                  "Architectural Shingles",
                  "Metal Roofing",
                  "Flat Roofing",
                  "TPO Roofing",
                  "EPDM Roofing",
                  "Modified Bitumen",
                  "Cedar Shakes",
                  "Tile Roofing"
                ].map((system, i) => (
                  <Badge key={i} variant="secondary" className="text-sm py-2 px-4">
                    {system}
                  </Badge>
                ))}
              </div>
            </div>
          </SlideUp>
        </div>
      </section>

      <Separator />

      {/* About / Meet Carlos Section */}
      <section id="about" className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <SlideUp>
              <div className="space-y-6">
                <Badge variant="secondary" className="gap-2">
                  <Award className="size-3" />
                  Meet the Owner
                </Badge>
                <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                  Carlos - <span className="text-primary">Expert Roofing Contractor</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  With over 15 years of experience in the roofing industry, Carlos founded Amaro's Roofing Services 
                  with one mission: to provide Chicago homeowners with honest, quality roofing work at fair prices.
                </p>
                <p className="text-lg text-muted-foreground">
                  As the owner, Carlos personally oversees every project to ensure the highest standards of 
                  workmanship. He believes in treating every home as if it were his own, which is why we've 
                  built such a strong reputation in the community.
                </p>
                <div className="space-y-3">
                  {[
                    "Licensed & Fully Insured",
                    "Hands-On Project Supervision",
                    "Honest, Upfront Pricing",
                    "Quality Materials Only"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="size-5 text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideUp>
            <StaggerContainer className="grid grid-cols-2 gap-4" staggerDelay={0.1}>
              {[
                { icon: Award, title: "Licensed", desc: "Fully licensed contractor" },
                { icon: Shield, title: "Insured", desc: "Comprehensive coverage" },
                { icon: Users, title: "Family Owned", desc: "Local Chicago business" },
                { icon: Star, title: "5-Star Rated", desc: "Google reviews" }
              ].map((item, i) => (
                <StaggerItem key={i}>
                  <HoverCard>
                    <Card className="text-center p-6 hover:border-primary/50 transition-all">
                      <item.icon className="size-10 mx-auto mb-3 text-primary" />
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </Card>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <Separator />

      {/* Why Choose Us Section */}
      <section id="why-us" className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <SlideUp>
            <div className="text-center space-y-4 mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Why Choose Amaro's Roofing?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                <span className="text-primary font-semibold">Quality</span>, <span className="text-primary font-semibold">Honesty</span>, and <span className="text-primary font-semibold">Value</span>
              </p>
            </div>
          </SlideUp>

          <StaggerContainer className="grid gap-8 sm:grid-cols-3" staggerDelay={0.15}>
            {[
              { icon: Shield, title: "Quality Workmanship", desc: "Every roof we install is built to last. We use premium materials and proven techniques to protect your home for decades." },
              { icon: DollarSign, title: "Fair, Honest Pricing", desc: "No hidden fees or surprise charges. We provide detailed estimates upfront so you know exactly what to expect." },
              { icon: Heart, title: "Customer First", desc: "Your satisfaction is our priority. From the first call to the final walkthrough, we're committed to exceeding your expectations." }
            ].map((item, i) => (
              <StaggerItem key={i}>
                <HoverCard>
                  <div className="text-center p-8 rounded-2xl border bg-card hover:border-primary/50 hover:shadow-xl transition-all duration-300 group">
                    <Float duration={4} distance={5}>
                      <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                        <item.icon className="size-10 text-primary" />
                      </div>
                    </Float>
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-muted-foreground text-lg">{item.desc}</p>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <SlideUp delay={0.4}>
            <div className="mt-12 p-8 bg-gradient-to-br from-primary/5 via-background to-accent/5 rounded-2xl border relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <h3 className="text-2xl font-semibold mb-4">
                  Your roof is your home's first line of <span className="text-primary">defense</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                  Don't trust it to just anyone. At Amaro's Roofing Services, we treat every project with the care and 
                  attention it deserves. Carlos personally inspects every job to ensure our high standards are met.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We're not the biggest roofing company in Chicago, but we work hard to be the best. 
                  Our goal is simple: earn your trust through quality work and honest service.
                </p>
              </div>
            </div>
          </SlideUp>
        </div>
      </section>

      <Separator />

      {/* Process Section */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SlideUp>
            <div className="text-center space-y-4 mb-16">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Our Simple Process
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Getting your roof done right is easy with Amaro's
              </p>
            </div>
          </SlideUp>

          {/* Connecting line for desktop only */}
          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-[12.5%] w-[75%] h-0.5 bg-gradient-to-r from-primary/50 via-primary to-primary/50 z-0" />
            
            <div className="grid gap-12 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: 1, title: "Free Consultation", desc: "Call us or fill out our form. We'll discuss your needs and schedule a time to inspect your roof" },
                { step: 2, title: "Detailed Estimate", desc: "We provide a thorough, written estimate with no hidden fees or surprises" },
                { step: 3, title: "Expert Installation", desc: "Our skilled crew completes your project efficiently while maintaining the highest quality" },
                { step: 4, title: "Final Walkthrough", desc: "Carlos personally inspects the work and ensures you're 100% satisfied" }
              ].map((item, index) => (
                <ScaleIn key={index} delay={0.1 + index * 0.15}>
                  <div className="flex flex-col items-center text-center">
                    <div className="mx-auto size-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center relative z-10 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300">
                      <span className="text-3xl font-bold">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-semibold mt-6">{item.title}</h3>
                    <p className="text-muted-foreground mt-2">{item.desc}</p>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* CTA Section */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl">
          <ScaleIn>
            <Card className="text-center overflow-hidden relative shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              <CardHeader className="space-y-4 pt-10 relative z-10">
                <CardTitle className="text-4xl font-serif">
                  Ready for a <GradientText>New Roof</GradientText>?
                </CardTitle>
                <CardDescription className="text-lg max-w-xl mx-auto">
                  Get a free, no-obligation quote today. We'll respond within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pb-10 relative z-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <MagneticButton>
                    <Button size="lg" className="w-full sm:w-auto group" asChild>
                      <Link href="#contact">
                        Get Free Quote
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </MagneticButton>
                  <Button variant="outline" size="lg" className="w-full sm:w-auto group" asChild>
                    <a href="tel:7085169180">
                      <Phone className="size-4" />
                      Call (708) 516-9180
                    </a>
                  </Button>
                </div>
                
                {/* Google Rating in CTA */}
                <div className="flex justify-center pt-4">
                  <GoogleRating />
                </div>
              </CardContent>
            </Card>
          </ScaleIn>
        </div>
      </section>

      <Separator />

      {/* FAQ Section */}
      <section id="faq" className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <SlideUp>
            <div className="text-center space-y-4 mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Common questions about our roofing services
              </p>
            </div>
          </SlideUp>

          <FadeIn delay={0.3}>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "How long does a roof replacement take?", a: "Most residential roof replacements take 1-3 days depending on the size and complexity of the roof. We work efficiently while never sacrificing quality. Weather conditions can sometimes affect the timeline, but we'll keep you informed every step of the way." },
                { q: "Do you offer free estimates?", a: "Yes! We provide free, no-obligation estimates for all roofing projects. Carlos will come to your property, inspect your roof, and provide a detailed written estimate. There's no pressure and no hidden fees." },
                { q: "What areas do you serve?", a: "We serve Chicago and the surrounding areas including the South Side, West Side, and nearby suburbs. Our service area includes most of Cook County. If you're unsure if we cover your area, just give us a call!" },
                { q: "Are you licensed and insured?", a: "Absolutely. Amaro's Roofing Services is fully licensed and carries comprehensive liability insurance and workers' compensation coverage. We're happy to provide proof of insurance upon request." },
                { q: "Do you help with insurance claims?", a: "Yes, we have extensive experience working with insurance companies on storm damage claims. We can document the damage, provide detailed estimates, and work directly with your insurance adjuster to help ensure you get fair coverage." },
                { q: "What types of roofing materials do you work with?", a: "We install and repair all major roofing materials including asphalt shingles, architectural shingles, metal roofing, flat roofing systems (TPO, EPDM, modified bitumen), cedar shakes, and more. We'll help you choose the best material for your home and budget." },
                { q: "Do you offer warranties?", a: "Yes. We stand behind our work with a workmanship warranty, and all materials we install come with manufacturer warranties. The specific warranty terms depend on the materials used and will be clearly explained in your estimate." },
                { q: "Can you repair my existing roof instead of replacing it?", a: "Often, yes! We always provide honest recommendations. If your roof can be effectively repaired, we'll tell you. If replacement is the better long-term value, we'll explain why. We never push unnecessary work." }
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border rounded-xl px-4 bg-background shadow-sm hover:shadow-md transition-shadow">
                  <AccordionTrigger className="text-left font-semibold hover:text-primary transition-colors py-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      <Separator />

      {/* Final CTA Section */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24 relative overflow-hidden">
        <Float duration={8} distance={25} className="absolute top-0 left-0 opacity-10">
          <div className="size-96 rounded-full bg-primary blur-3xl" />
        </Float>
        <Float duration={10} distance={20} className="absolute bottom-0 right-0 opacity-10">
          <div className="size-80 rounded-full bg-accent blur-3xl" />
        </Float>
        
        <div className="mx-auto max-w-4xl relative z-10">
          <div className="text-center space-y-8">
            <SlideUp>
              <div className="space-y-4">
                <h2 className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
                  Let's Protect Your <GradientText>Home</GradientText>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Contact us today for a free consultation and quote. Quality roofing services 
                  from a local contractor you can trust.
                </p>
              </div>
            </SlideUp>

            <StaggerContainer className="grid gap-6 sm:grid-cols-2" staggerDelay={0.15}>
              <StaggerItem>
                <HoverCard>
                  <Card className="h-full hover:border-primary/50 hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader className="relative z-10">
                      <Float duration={3} distance={5}>
                        <MapPin className="size-12 mb-4 text-primary mx-auto" />
                      </Float>
                      <CardTitle>Visit Us</CardTitle>
                      <CardDescription>Our Location</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 relative z-10 text-center">
                      <p className="font-medium">
                        3802 W 68th Pl<br />
                        Chicago, IL 60629<br />
                        United States
                      </p>
                      <Button variant="outline" className="w-full" asChild>
                        <a href="https://maps.google.com/?q=3802+W+68th+Pl+Chicago+IL+60629" target="_blank" rel="noopener noreferrer">
                          Get Directions
                          <ArrowRight className="size-4" />
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </HoverCard>
              </StaggerItem>

              <StaggerItem>
                <HoverCard>
                  <Card className="h-full hover:border-primary/50 hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader className="relative z-10">
                      <Float duration={3} distance={5}>
                        <Phone className="size-12 mb-4 text-primary mx-auto" />
                      </Float>
                      <CardTitle>Call Us</CardTitle>
                      <CardDescription>Speak directly with Carlos</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 relative z-10">
                      <a
                        href="tel:7085169180"
                        className="block text-center text-4xl font-bold text-primary hover:scale-105 transition-transform origin-center"
                      >
                        (708) 516-9180
                      </a>
                      <p className="text-sm text-muted-foreground text-center">
                        Monday - Saturday, 7am - 7pm
                      </p>
                      <Button variant="outline" className="w-full group" asChild>
                        <a href="tel:7085169180">
                          <Phone className="size-4" />
                          Call Now
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>

            <SlideUp delay={0.4}>
              <div className="pt-8">
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  {["Licensed & Insured", "Free Estimates", "5-Star Google Rating", "Local Chicago Business"].map((item, i) => (
                    <FadeIn key={i} delay={0.5 + i * 0.1}>
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-primary" />
                        {item}
                      </span>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </SlideUp>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="size-10 rounded-lg bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center shadow-lg">
                  <HomeIcon className="size-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-lg leading-tight">
                    <span className="text-red-500">Amaro's</span>
                  </div>
                  <div className="text-xs text-muted-foreground font-medium">Roofing Services</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional roofing services for residential and commercial properties in Chicago and surrounding areas.
              </p>
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-sm font-medium">5.0 Google Rating</span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="font-semibold">Contact Us</h4>
              <div className="space-y-3 text-sm">
                <a href="tel:7085169180" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="size-4" />
                  <span>(708) 516-9180</span>
                </a>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="size-4 shrink-0 mt-0.5" />
                  <span>
                    3802 W 68th Pl<br />
                    Chicago, IL 60629
                  </span>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="space-y-4">
              <h4 className="font-semibold">Service Areas</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Chicago, IL</p>
                <p>South Side</p>
                <p>West Side</p>
                <p>Southwest Suburbs</p>
                <p>& Surrounding Areas</p>
              </div>
            </div>

            {/* Services Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Roof Installation</li>
                <li>Roof Repair</li>
                <li>Roof Replacement</li>
                <li>Storm Damage Repair</li>
                <li>Roof Inspection</li>
                <li>Emergency Services</li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <Separator className="my-8" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Amaro's Roofing Services. All Rights Reserved.
            </p>
            <div className="flex flex-wrap gap-4">
              <span>Licensed & Insured Roofing Contractor</span>
              <span className="hidden sm:inline">|</span>
              <span>Chicago, IL</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
