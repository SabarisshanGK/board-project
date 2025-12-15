"use client";

import { useOrganization } from "@clerk/nextjs";
import { EmptyOrg } from "./_components/empty-org";
import { BoardList } from "./_components/board-list";
import { use } from "react";

interface HomePageProps{
    searchParams: Promise<{
        search?: string;
        favourites?: string;
    }>;
};

const HomePage = ( { searchParams }: HomePageProps ) =>{
    const { organization } = useOrganization();

    const resolvedParams = use(searchParams);

    return(
        <div className="p-6 flex-1 h-[calc(100%-80px)]">
           {
            !organization ?(
                 <EmptyOrg/>
            ):(
                <BoardList orgId={organization.id} query={resolvedParams}/>
            )
           }
        </div>
    )
}

export default HomePage;