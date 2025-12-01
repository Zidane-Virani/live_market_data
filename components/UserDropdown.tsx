'use client'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LogOut } from "lucide-react"
import NavItems from "./NavItems"

const UserDropdown = () => {

    const router:any = useRouter(); 

    const handleSignOut: () => Promise<void> = async () => {
        router.push("/sign-in");
      };

      const user = { name: 'Zidane', email: 'zidane.com' };

    return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 hover:text-yellow-500 text-gray-4 bg-transparent border-none px-2 py-1 rounded" type="button">
              <Avatar className="h-8 w-8"><AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                {user.name[0]}
              </AvatarFallback>
              </Avatar>

              <div className="hidden md:flex flex-col items-start">
                <span className="text-base font-medium text-gray-400">
                    {user.name}
                </span>
              </div>
            </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="text-gray-400">
            <DropdownMenuLabel className="">
                <div className="flex relative items-center gap-3 py-2">
                    <Avatar className="h-10 w-10"><AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                    {user.name[0]}
                    </AvatarFallback>
                    </Avatar>
                </div>
                <div className="flex flex-col">
                    <span className="text-base font-medium text-gray-400">
                        {user.name}
                    </span>
                    <span className="text-sm text-gray-500">
                        {user.email}
                    </span>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-gray-600"/>
            <DropdownMenuItem onClick={handleSignOut} className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer">
                <LogOut className="mr-2 h-4 w-4 hidden md:block" />
                Log out
            </DropdownMenuItem>
            <DropdownMenuSeparator className="hidden sm:block bg-gray-600"/>
            <nav className="sm:hidden">
                <NavItems />
            </nav>
            
        </DropdownMenuContent>
    </DropdownMenu>
    )
}

export default UserDropdown
