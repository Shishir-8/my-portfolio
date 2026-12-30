
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

import { BorderBeam } from "../ui/border-beam";
import { Button } from "../ui/button";

const HeroSection = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 pt-16 md:pt-20">

      <div className="flex flex-col gap-5 order-2 md:order-1 flex-1">
        <div className="space-y-3">
          {/* <p className="text-sm font-medium text-muted-foreground tracking-wide">
            SOFTWARE DEVELOPER
          </p> */}

          <h1 className="text-3xl md:text-4xl font-semibold lg:text-5xl dark:text-white tracking-tight">
            Hi, I am Shishir
          </h1>
        </div>

        <p className="text-gray-600 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance max-w-2xl leading-relaxed">
          Frontend Developer specializing in{" "}
          <strong className="font-medium text-foreground">
            React & Next.js
          </strong>
          , building responsive, performance-driven web applications.
          Expanding capabilities into{" "}
          <strong className="font-medium text-foreground">
            Django & Full-Stack Development
          </strong>{" "}
          to build end-to-end web products.
        </p>

        {/* Social Links */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            asChild
            className="h-10 px-5 gap-2 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            <Link
              href="https://github.com/shishir-8"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="h-[18px] w-[18px]" />
              GitHub
              <ArrowUpRight className="h-4 w-4 opacity-60" />
            </Link>
          </Button>

          <Button
            variant="outline"
            asChild
            className="h-10 px-5 gap-2 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            <Link
              href="https://www.linkedin.com/in/YOUR_USERNAME/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="h-[18px] w-[18px]" />
              LinkedIn
              <ArrowUpRight className="h-4 w-4 opacity-60" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Profile Image */}
      <div className="relative h-40 w-40 md:h-60 md:w-60 overflow-hidden rounded-full shrink-0 order-1 md:order-2 ring-1 ring-border/50">
        <Image
          src="/hero.jpg"
          alt="Shishir Oli"
          fill
          className="object-cover grayscale-20 transition-transform duration-700 hover:scale-105"
          priority
          sizes="(max-width: 768px) 160px, 240px"
        />

        <BorderBeam
          duration={6}
          size={100}
          borderWidth={3}
          className="from-transparent via-red-500 to-transparent"
        />

        <BorderBeam
          duration={6}
          delay={3}
          size={100}
          borderWidth={3}
          className="from-transparent via-green-500 to-transparent"
        />
      </div>
    </section>
  );
};

export default HeroSection;
