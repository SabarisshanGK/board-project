'use client';
import { UserButton,OrganizationSwitcher } from '@clerk/nextjs';
import { SearchInput } from './search-input';
import { InviteButton } from './invite-button';

export const Navbar = () => {
    return(
        <div className="flex items-center gap-x-4 p-5">
            <div className="hidden lg:flex lg:flex-1">
                <SearchInput/>
            </div>
            <div className='block lg:hidden flex-1'>
                 <OrganizationSwitcher
                    hidePersonal
                    appearance={{
                        elements:{
                            rootBox:{
                                width:"100%",
                                display:"flex",
                                justifyContent:"center",
                                alignItems: "center",
                                maxWidth:"376px"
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
            </div>
            {/* <InviteButton/> */}
            <UserButton/>
        </div>
    )
}