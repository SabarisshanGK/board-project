'use client';

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { OrganizationSwitcher } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Star } from "lucide-react";
import { useSearchParams } from "next/navigation";

const poppins = Poppins({
    subsets:["latin"],
    weight:["600"]
})

export const OrgSidebar = () => {

    const searchParams = useSearchParams();
    const favourites = searchParams.get("favourites")

    return(
        <div className="hidden lg:flex flex-col space-y-6 w-[206px] pl-5 pt-5">
            <Link href="/">
                <div className="flex items-center gap-x-2">
                    <Image
                        src="/logo.svg"
                        alt="logo"
                        width={60}
                        height={60}
                    />
                    <span className={cn("font-semibold text-2xl",poppins.className)}>Boardy</span>
                </div>
            </Link>
            <OrganizationSwitcher
                hidePersonal
                appearance={{
                    elements:{
                        rootBox:{
                            width:"100%",
                            display:"flex",
                            justifyContent:"center",
                            alignItems: "center"
                        },
                        organizationSwitcherTrigger:{
                            width:"100%",
                            padding: "6px",
                            borderRadius: "8px",
                            border: "1px solid #E5E7EB",
                            justifyContent:"space-between",
                            backgroundColor: "white"
                        }
                    }
                }}
            />
            <div className="space-y-1 w-full">
                <Button asChild size={"lg"} variant={favourites?"ghost":"secondary"} className="font-normal justify-start px-2 w-full">
                    <Link href="/">
                        <LayoutDashboard className="w-4 h-4 mr-2"/>
                        Team boards
                    </Link>
                </Button>
                <Button asChild size={"lg"} variant={favourites?"secondary":"ghost"} className="font-normal justify-start px-2 w-full">
                    <Link href={{
                        pathname: "/",
                        query: { favourites: true }
                    }}>
                        <Star className="w-4 h-4 mr-2"/>
                        Favourite boards
                    </Link>
                </Button>
            </div>
        </div>
    )
}