import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { CreateOrganization } from "@clerk/nextjs";
import Image from "next/image"

export const EmptyOrg = () =>{
    return(
        <div className="h-full flex flex-col items-center justify-center">
            <Image
                src="/elements.svg"
                alt="Empty"
                width={200}
                height={200}
            />
            <h2 className="text-2xl font-semibold mt-6">Welcome to Board</h2>
            <p className="text-muted-foreground mt-2 text-sm">Create an organization to get started</p>
            <div className="mt-6">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button size={"lg"}>Create organization</Button>
                    </DialogTrigger>
                    <DialogContent className="p-0 bg-transparent border-none  max-w-[480px]">
                        <DialogTitle className="sr-only">Create organization</DialogTitle>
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
            </div>
        </div>
    )
}