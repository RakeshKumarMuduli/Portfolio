import Section from "./Section";
import { curve, heroBackground } from "../assets";
import useTypingEffect from "./js/TypingEffect";
import Button from "./Button";

const Hero = () => {
  const { text } = useTypingEffect(["a Full-Stack Developer.", "a Gamer."]);
  

  return (
    <Section
      className="pt-[12rem] -mt-[5.25rem]"
      crosses crossesOffset="lg:translate-y-[5.25rem]"
      customPaddings id="about-me"
    >
      <div className="container relative">
        <div className="relative z-1 max-w-[62rem] mx-auto text-center mb-[3.875rem] md:mb-20 lg:mb-[6.25rem]">
          <h1 className="h1 mb-6">
            Hello,&nbsp;I&nbsp;Am {` `}
            <span className="inline-block relative">
             Rakesh Kumar Muduli
              <img
                src={curve}
                className="absolute top-full left-0 w-full xl:-mt-2"
                width={624}
                height={28}
                alt="Curve"
              />
            </span>
          </h1>
          <p className="body-1 max-w-3xl mx-auto mb-6 text-n-2 lg:mb-8">
            I am {text}

          </p>
          <Button href="https://www.linkedin.com/in/rakesh-kumar-muduli-532091264/" white>
            Connect With Me
          </Button>
        </div>
      </div>
      <div className="container relative z-2 text-center"> {/* Centering text */}
        <h1 className="h3 mb-6 inline-block relative"> {/* Using inline-block to allow positioning */}
          <span className="inline-block relative font-code text-transform: uppercase">
            About Me
            <img
              src={curve}
              className="absolute left-0 bottom-0 w-full xl:-mt-2"
              width={624}
              height={28}
              alt="Curve"
            />
          </span>
          <p className="body-1 mx-50 pt-5 mb-6 text-n-2 lg:mb-6">
           Hi I'm <b>Rakesh Kumar Muduli</b> — a full-stack Java developer who 
          enjoys building end-to-end applications from pixel-perfect UIs to high-performance backend services..
        <p>• Backend beast with **Java + Spring Boot 3** (microservices, security, event-driven systems)</p>    
        <p>• Frontend lover — **React / Next.js / TypeScript / Tailwind** — I care about performance, accessibility & beautiful DX</p>  
        <p>  • DSA enjoyer — regularly grind LeetCode (700+ solved) & love optimizing algorithms</p>
          </p>
        </h1>
      </div>
      <div className="absolute inset-0 w-auto" style={{ backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'blur(2px)' }}></div> {/* Background image with blur */}
      <div className="absolute inset-0 bg-black opacity-50" />
    </Section>
  );
};

export default Hero;
