"use client";

import { Hint } from "@/components/hint";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CreateOrganization } from "@clerk/nextjs";
import { Plus } from "lucide-react";

export const NewButton = () => {
    return(
        <Dialog>
            <DialogTrigger asChild>
                <div className="aspect-square">
                     <Hint label="Create organization" side="right" align="start" sideOffset={16}>
                            <button className="bg-white/25 cursor-pointer h-full w-full rounded-md flex items-center justify-center opacity-60 hover:opacity-100 transition">
                                <Plus className="text-white"/>
                            </button>  
                    </Hint>
                </div>
            </DialogTrigger>
            <DialogContent className="p-0 bg-transparent border-none max-w-[480px]">
                <DialogTitle className="sr-only">Create Organization</DialogTitle>
                <CreateOrganization appearance={{
                    elements:{
                        rootBox:{
                            width:"100%",
                            height:"100%",
                            border: 0,
                        },
                        cardBox:{
                           width:"100%",
                            height:"100%",
                            border: 0,  
                        }
                    }
                }}/>
            </DialogContent>
        </Dialog>
    )
}