"use client";

import { PersistentSOS } from "./PersistentSOS";
import { SideNavigation } from "./SideNavigation";

export function JourneyLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative min-h-screen">
            <SideNavigation />
            <PersistentSOS />
            {children}
        </div>
    );
}
