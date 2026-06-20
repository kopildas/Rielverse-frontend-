"use client";

import {
  // BadgeCheck,
  // Bell,
  ChevronsUpDown,
  // CreditCard,
  LogOut,
  // Sparkles,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  // DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { UserTypes } from "@/types/user";
import {  useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import Link from "next/link";


export function NavUser({
  user,
  items,
}: {
  user: UserTypes;
  items: {
    title: string;
    url: string;
    icon: string;
  };
}) {
  const { isMobile } = useSidebar();
  const router = useRouter();

  if (!user) {
    return null;
  }
  const avatar = (
    <Avatar className="h-8 w-8 rounded-lg">
      <AvatarFallback className="rounded-lg uppercase">
        {user.name ? user.name.substring(0, 2) : "Us"}
      </AvatarFallback>
    </Avatar>
  );

  return (
    <SidebarMenu>
      <SidebarMenuItem>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
              {avatar}
              <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-semibold">{user.name ? user.name : "User"}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}>
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                {avatar}
                <Link
                  href={"/dashboard/profile"}
                  className="grid flex-1 text-left text-sm leading-tight cursor-pointer">
                  {/* <span className="truncate font-semibold">{user.name}</span> */}
                  <span className="truncate font-semibold">{user.name ? user.name : "User"}</span>
                  <span className="truncate text-xs">{user.email}</span>
                </Link>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              role="button"
              className="cursor-pointer"
              onClick={() => {
                 localStorage.clear();

                 document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
                 document.cookie = "user_email=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
 
                //  router.push('/');
                window.location.href = '/';
                // router.push(ROUTES.API.AUTH.LOGOUT);
              }}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
