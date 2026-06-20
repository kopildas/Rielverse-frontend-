import { Header } from '@/components';
import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';

import { DashboardSidebar } from '@/components/layout/dashboard/sidebar/dashboard-sidebar';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarInset,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
} from '@/components/ui/sidebar';
import NavTop from '@/components/layout/dashboard/navbar/nav-top';
import NavPath from '@/components/layout/dashboard/topbar/nav-path';
import { Separator } from '@/components/ui/separator';
import {
    COMMON_NAVMAINITEMS,
    SUPERUSER_NAVMAINITEMS,
    AGENT_NAVMAINITEMS,
    USER_NAVMAINITEMS,
    FOOTER_NAVMAINITEMS,
    NAVMAINITEMS,
} from '@/config/routes-dashboard';
import { NavMain } from '@/components/layout/dashboard/navbar/nav-main';
// import { NavUser } from '@/components/layout/dashboard/navbar/nav-user';
import ClientNavUser from '@/components/layout/dashboard/navbar/ClientNavUser';
import ClientSideNavMain from '@/components/layout/dashboard/navbar/ClientSideNavMain';
import ClientToaster from '@/components/ui/ClientToaster';
import Script from 'next/script';

interface UserTypes {
    _id: string;
    name: string;
    email: string;
    role: 'Hatchling' | 'Stork' | 'User' | 'Admin' | 'SuperAdmin';
    address: string;
    phone: string;
    password: string;
    registerDoc: string;
    emailActive: string;
    accountApproved: string;
    isEmail: string;
    UserId: string;
    accessToken: string;
}

const outfit = Outfit({
    subsets: ['latin', 'latin-ext'],
});

export const metadata: Metadata = {
    title: 'Rielverse',
    description: 'Insurance Agency Management Interface',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const dummyUser: UserTypes = {
        _id: '123',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Hatchling',
        address: '123 Main St',
        phone: '555-1234',
        password: '',
        registerDoc: '',
        emailActive: 'true',
        accountApproved: 'true',
        isEmail: 'true',
        UserId: 'user123',
        accessToken: 'token123',
    };

    return (
        <html lang='en'>
            <body className={`${outfit.className} antialiased`}>
                {/* jQuery BEFORE the plugin */}
                {/* <Script
                    id='jquery'
                    src='https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js'
                    strategy='beforeInteractive'
                />
                <Script
                    id='payway-plugin'
                    src='https://checkout.payway.com.kh/plugins/checkout2-0.js'
                    strategy='afterInteractive'
                /> */}

                <SidebarProvider defaultOpen={false}>
                    <Sidebar collapsible='icon'>
                        <SidebarHeader>
                            <NavTop />
                        </SidebarHeader>
                        <SidebarContent>
                            <ClientSideNavMain />
                            {/* <NavMain items={[...USER_NAVMAINITEMS, ...NAVMAINITEMS["Agent"] as any[]]} /> */}
                        </SidebarContent>
                        <SidebarFooter>
                            {/* <NavUser user={dummyUser} items={FOOTER_NAVMAINITEMS}/> */}
                            <ClientNavUser />
                        </SidebarFooter>
                        <SidebarRail />
                    </Sidebar>{' '}
                    <SidebarInset>
                        <header className='flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12'>
                            <div className='flex items-center gap-2 px-4'>
                                <SidebarTrigger className='-ml-1' />
                                <Separator
                                    orientation='vertical'
                                    className='mr-2 h-4'
                                />
                                <NavPath />
                            </div>
                        </header>
                        <div className='p-4'>{children}</div>
                    </SidebarInset>
                </SidebarProvider>

                <div className='toster_z_index'>
                    <ClientToaster />
                </div>
            </body>
        </html>
    );
}
