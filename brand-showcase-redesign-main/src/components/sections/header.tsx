"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinkClass =
  "group inline-flex h-full w-max items-center justify-center bg-transparent px-6 py-2 text-base font-normal text-foreground transition-colors hover:bg-accent focus:bg-accent focus:outline-none data-[state=open]:bg-accent";

export default function Header() {
  const [language, setLanguage] = React.useState<"EN" | "KM">("EN");

  return (
    <header className="sticky top-0 z-50 w-full bg-background shadow-sm">
      <div className="bg-background">
        <div className="container mx-auto flex h-[88px] max-w-[1200px] items-center justify-end px-6 relative">
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center">
            <Link href="/" className="group relative h-[49px] w-[129px]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/bf0da7_c50b76b7453a4452a2dd684aa6d82e8e_mv2-1.png"
                alt="LSV Logo"
                width={129}
                height={49}
                className="object-contain transition-opacity duration-300 group-hover:opacity-0"
              />
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/bf0da7_4730912527e542c4b2ffa3b6b70c888b_mv2-2.png"
                alt="LSV Logo Hover"
                width={129}
                height={49}
                className="absolute inset-0 object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </Link>
            <div className="mx-4 h-8 w-px bg-divider" />
            <Link
              href="/"
              className="font-secondary text-[19px] font-light tracking-[0.05em] text-foreground"
            >
              LSV Industry
            </Link>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex h-[24px] min-w-[53px] items-center justify-between border border-black px-2 text-base text-foreground hover:bg-accent transition-colors">
                <span>{language}</span>
                <ChevronDown className="ml-2 h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="min-w-[53px] rounded-none border-black p-0"
            >
              <DropdownMenuItem 
                className="cursor-pointer justify-center rounded-none focus:bg-accent p-1"
                onClick={() => setLanguage("EN")}
              >
                EN
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="cursor-pointer justify-center rounded-none focus:bg-accent p-1"
                onClick={() => setLanguage("KM")}
              >
                KM
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <nav className="border-y border-border">
        <div className="container mx-auto flex h-[65px] items-center justify-center">
          <NavigationMenu>
            <NavigationMenuList className="h-full">
              <NavigationMenuItem className="h-full">
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className={navLinkClass}>
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem className="h-full">
                <NavigationMenuTrigger
                  className={`${navLinkClass} bg-accent`}
                >
                  OKA
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="w-[247px] bg-background p-2 shadow-lg">
                    <li>
                      <Link href="#" legacyBehavior passHref>
                        <NavigationMenuLink className="block select-none rounded-sm p-3 text-base leading-none no-underline outline-none transition-colors hover:bg-accent">
                          OKA Laundry liquid deterget
                        </NavigationMenuLink>
                      </Link>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem className="h-full">
                <NavigationMenuTrigger className={navLinkClass}>
                  Our Story
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="w-[150px] bg-background p-2 shadow-lg">
                    <li>
                      <Link href="#" legacyBehavior passHref>
                        <NavigationMenuLink className="block select-none rounded-sm p-3 text-base leading-none no-underline outline-none transition-colors hover:bg-accent">
                          Who we are
                        </NavigationMenuLink>
                      </Link>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem className="h-full">
                <Link href="#" legacyBehavior passHref>
                  <NavigationMenuLink className={navLinkClass}>
                    Tips for you
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem className="h-full">
                <Link href="#" legacyBehavior passHref>
                  <NavigationMenuLink className={navLinkClass}>
                    Contact
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </nav>
    </header>
  );
}