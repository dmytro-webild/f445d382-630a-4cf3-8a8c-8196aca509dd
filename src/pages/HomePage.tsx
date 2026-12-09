import HeroCanvasName from "@/components/sections/hero/HeroCanvasName";
import WhoWeAreSection from "@/components/sections/about/WhoWeAreSection";
import PlaygroundGallerySection from "@/components/sections/gallery/PlaygroundGallerySection";
import ServicesCanvasBoard from "@/components/sections/features/ServicesCanvasBoard";
import GalleryFolderStack from "@/components/sections/gallery/GalleryFolderStack";
import TestimonialCommentCards from "@/components/sections/testimonial/TestimonialCommentCards";
import FaqCommentThreads from "@/components/sections/faq/FaqCommentThreads";
import ContactFramedWindow from "@/components/sections/contact/ContactFramedWindow";
import DaycareLocations from "@/components/sections/contact/DaycareLocations";
import DailyAdventuresSection from "@/components/sections/gallery/DailyAdventuresSection";
import LoaderTypingBubble from "@/components/loaders/LoaderTypingBubble";

export default function HomePage() {
  return (
    <>
      <LoaderTypingBubble
        word="Welcome to Amazing Creations!"
      />

      <div id="hero" data-webild-section="HeroCanvasName" data-webild-section-id="HeroCanvasName-1" data-section="hero" data-scene>
        <HeroCanvasName
          note="✨ Surreal Editorial Experience 🎨"
          title="AMAZING CREATIONS"
          notes={[
            "🏫 3 Loving Philly Centers",
            "⏰ Open Daily 6:00 AM – 6:00 PM"
          ]}
          status="🌈 Enrolling Little Explorers at Castor, Ashton & Orthodox! 🧸"
          description="Where little dreamers play, learn, and grow every single day! Discover three loving Philly centers filled with fun adventures, creative discoveries, and warm smiles."
          primaryButton={{
            text: "🎉 Enroll Today!",
            href: "#contact"
          }}
          secondaryButton={{
            text: "📍 Explore 3 Locations",
            href: "#locations"
          }}
          tags={[
            "🎨 Creative Early Learning",
            "📍 Northeast Philly",
            "🧸 Loving Care"
          ]}
          avatars={[
            { imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969793-k0jjscde.jpg?_wi=3", imageAlt: "Graduation scholar" },
            { imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969791-1b831op9.jpg?_wi=3", imageAlt: "Autumn celebration" }
          ]}
          timeZone="America/New_York"
          introDelay={1.6}
        />
      </div>

      <div id="about" data-webild-section="WhoWeAreSection" data-webild-section-id="WhoWeAreSection-1" data-section="about">
        <WhoWeAreSection
          note="WHO WE ARE — AMAZING CREATIONS"
          title="Discover Amazing Creations"
          whoWeAreSubtitle="Who We Are"
          whoWeAreParagraph1="Amazing Creations is a child development and early learning organization serving families across Northeast Philadelphia through three convenient locations."
          whoWeAreParagraph2="We believe every child deserves a safe, welcoming, and supportive environment where they can learn, explore, play, express their creativity, and grow with confidence."
          whatWeDoSubtitle="WHAT WE DO"
          whatWeDoParagraph1="We provide childcare and early learning experiences designed to support children’s development. Through creative activities, play, social interaction, and foundational learning, we encourage children to discover their abilities, develop important skills, build friendships, and prepare for their next educational steps."
          whatWeDoParagraph2="Our goal is to create a warm and caring environment where every child feels valued, supported, and inspired to learn."
        />
      </div>

      <div id="playground-gallery" data-webild-section="PlaygroundGallerySection" data-webild-section-id="PlaygroundGallerySection-1" data-section="playground-gallery">
        <PlaygroundGallerySection />
      </div>

      <div id="services" data-webild-section="ServicesCanvasBoard" data-webild-section-id="ServicesCanvasBoard-1" data-section="services">
        <ServicesCanvasBoard
          note="Nurturing Young Minds ✨"
          title="Care & Learning"
          description="A joyful blend of emotional growth, creative discovery, and foundational early learning."
          items={[
            {
              title: "Social Bonds",
              description: "Nurturing gentle bonds, empathy, and friendship among children.",
              tags: [
                "Friendship",
                "Empathy",
                "Group Play",
                "Sharing"
              ],
              href: "#contact",
              linkText: "Learn more"
            },
            {
              title: "Early Learning",
              description: "Building math and reading foundations through engaging discovery.",
              tags: [
                "Letters & Numbers",
                "Discovery",
                "Storytelling",
                "Puzzles"
              ],
              href: "#contact",
              linkText: "Learn more"
            }
          ]}
          linkText="Learn more"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFolderStack" data-webild-section-id="GalleryFolderStack-1" data-section="gallery" data-scene>
        <GalleryFolderStack
          note="Surreal Editorial Magazine"
          title="Cinematic Stories & Architectural Wonders"
          description="An artistic editorial photoshoot showcasing real moments, dramatic lighting, and high-fashion visual storytelling."
          tabLabel="Feature"
          linkText="Enroll at Daycare"
          fileLabel="Editorial Spread"
          items={[
            {
              title: "The Grand Graduation Runway",
              date: "Editorial Issue 01",
              intro: "Young scholars stepping into the spotlight in striking red and sapphire ceremonial robes holding golden diplomas.",
              description: "Preserving recognizable facial expressions and genuine smiles while introducing high-contrast spotlighting and editorial magazine framing.",
              story: "A milestone celebration of growth, confidence, and early learning achievement captured in high fashion.",
              tags: ["Graduation Gala", "Editorial Portrait", "Preschool Excellence"],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969793-k0jjscde.jpg?_wi=4",
              imageAlt: "Preschool graduation ceremony with children in red and blue caps and gowns",
              href: "#contact"
            },
            {
              title: "The Emerald Checkered Sanctuary",
              date: "Architectural Series",
              intro: "An expansive early learning sanctuary bathed in geometric yellow-green light grid and sunlit play zones.",
              description: "Transforming interior classroom dimensions into a surreal architectural design feature with dramatic ambient sunbeams.",
              story: "A spacious play floor designed for boundless movement, discovery, and social development.",
              tags: ["Classroom Geometry", "Sunlit Haven", "Philly Campus"],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969792-nlyq0ojx.jpg?_wi=3",
              imageAlt: "Daycare classroom with vibrant yellow and green checkered floor",
              href: "#contact"
            },
            {
              title: "Wonderland Autumn Banquet",
              date: "Festive Gastronomy",
              intro: "A surreal banquet table adorned with artisanal cupcakes, floating celebratory spheres, and dramatic party chiaroscuro.",
              description: "A high-fashion culinary presentation capturing the joy and vibrant colors of seasonal festivities.",
              story: "Unforgettable festive gatherings filled with laughter, treats, and community warmth.",
              tags: ["Autumn Feast", "Cupcake Gala", "Celebration"],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969791-1b831op9.jpg?_wi=4",
              imageAlt: "Halloween party table with cupcakes and festive balloon decorations",
              href: "#contact"
            },
            {
              title: "The Cobalt Monolith Campus",
              date: "Exterior Landmark",
              intro: "Standing proud in royal midnight azure with brilliant golden lines, welcoming families to Orthodox Street.",
              description: "An iconic architectural presentation framing the center as a modern, high-end educational landmark.",
              story: "Safe, welcoming, and modern facilities across three Philadelphia locations.",
              tags: ["Philly Landmark", "Azure Facade", "Amazing Creations 3"],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969792-lahin1zl.jpg?_wi=3",
              imageAlt: "Amazing Creations 3 royal blue building exterior with yellow trim",
              href: "#contact"
            },
            {
              title: "Celestial Play Discovery",
              date: "Surreal Moments",
              intro: "Capturing childhood curiosity through surreal editorial lens direction and luminous highlight accents.",
              description: "A celebration of imagination, warmth, and lifelong learning through artistic editorial perspective.",
              story: "Nurturing early dreamers in a safe, inspiring, and loving environment.",
              tags: ["Creative Discovery", "Cinematic Lens", "Pure Wonder"],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969793-yzlirlb7.jpg?_wi=2",
              imageAlt: "Childhood wonder and creative discovery",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="locations" data-webild-section="DaycareLocations" data-webild-section-id="DaycareLocations-1" data-section="locations">
        <DaycareLocations
          note="Our Philly Centers"
          title="Three Convenient Locations"
          description="Visit our loving centers located at 8114 Castor Ave, 8962 Ashton Rd, and 1616 Orthodox St in Philadelphia, PA."
        />
      </div>

      <div id="adventures" data-webild-section="DailyAdventuresSection" data-webild-section-id="DailyAdventuresSection-1" data-section="adventures">
        <DailyAdventuresSection
          note="✨ Real Daycare Life"
          title="Joyful Daily Adventures"
          description="Step inside our vibrant classrooms, playful outdoor yards, festive holiday parties, and hands-on creative spaces where happy childhood memories are made every day."
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCommentCards" data-webild-section-id="TestimonialCommentCards-1" data-section="testimonial">
        <TestimonialCommentCards
          note="Parent reviews"
          title="Philly parent reviews"
          cardLabel="Google Review"
          items={[
            {
              quote: "Amazing creations is one of the best daycares in the NE. My kids been going here for a couple years now! Fabrina is absolutely amazing, caring, supportive and nurturing. My two littles adore her! They really do go above and beyond to protect your little ones. I’m blessed to find such an amazing daycare! If you’re looking for great hours and a team who treat your babies like their own, this is the place to be!",
              name: "Janice Rollinson",
              rating: 5,
              posted: "8 months ago",
              company: "Parent Reviewer"
            },
            {
              quote: "Absolutely love this daycare center. My son has been going here for a few months now and they are nothing short of amazing. The staff is so patient, nurturing and loving towards my son and the center always looks and smells clean so I have no worries when I drop him off everyday. I love that they take the initiative to wipe the kids face clean and change their shirts when they get dirty from snot and food. Many centers don’t do this, so I’m thankful that they do this extra step because I am a picky mom lol. I truly love this daycare and plan to keep my son here until he attends kindergarten, so if your hesitant about putting your child here, don’t be, they are GREAT!!!",
              name: "Tyeasha Stanton",
              rating: 5,
              posted: "8 years ago",
              company: "Parent Reviewer"
            },
            {
              quote: "A place where a child can go, and be a child. My son feels Loved, he feels cared for, and he is building his confidence through creative curriculum. Amazing creations is amazingly creating an honest, thoughtful and unique young man. These unbelievable care takers of my son are beyond words to describe. Each one unique and professional in ways that this society would be better if mimicked. My review is way over due. I Love and thank everyone who works in this establishment for the commitment and precision care given to not only my child but to all that grace your space. Continue to live in love and creating Amazing little human beings.",
              name: "GrnIdBndt",
              rating: 5,
              posted: "5 years ago",
              company: "Parent Reviewer",
              positiveTags: ["Responsiveness", "Reliability", "Quality", "Professionalism", "Value"]
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCommentThreads" data-webild-section-id="FaqCommentThreads-1" data-section="faq">
        <FaqCommentThreads
          title="Before you visit"
          items={[
            {
              title: "What are your operating hours?",
              description: "We are open every day from 6:00 AM to 6:00 PM.",
              reactions: 4
            },
            {
              title: "Where are your daycare centers located?",
              description: "We have three locations in Northeast Philadelphia, PA: 8114 Castor Ave (PA 19152), 8962 Ashton Rd (PA 19136), and 1616 Orthodox St (PA 19124). All locations feature open daily hours.",
              reactions: 8
            },
            {
              title: "How can I schedule a tour or enroll?",
              description: "Fill out the inquiry form below or call us directly at (215) 609-4499.",
              reactions: 3
            },
            {
              title: "Are you open on weekends?",
              description: "Yes, our doors are open seven days a week from 6:00 AM to 6:00 PM.",
              reactions: 6
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFramedWindow" data-webild-section-id="ContactFramedWindow-1" data-section="contact">
        <ContactFramedWindow
          title="Enroll Your Child"
          submitText="Send Inquiry"
          successText="Thank you! We will contact you soon."
          caption="Visit our Philly centers!"
          chip="ENROLL NOW"
          images={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795540302974-qzyxbefs.jpg?_wi=3",
              imageAlt: "Children engaging in joyful cartoon daycare learning"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795540302975-196ctxl9.jpg?_wi=3",
              imageAlt: "Story circles and interactive cartoon activities"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795540302976-lgxwv9pl.jpg?_wi=3",
              imageAlt: "Creative building and hands-on cartoon play"
            }
          ]}
          nameLabel="Parent Name"
          emailLabel="Email Address"
          extraLabel="Phone Number"
          messageLabel="Child Details"
        />
      </div>
    </>
  );
}
