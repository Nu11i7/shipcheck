"use client";
import { Bug, ChartNoAxesColumn, Folder, Layers, LayoutDashboard, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

const menuItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Projects", href: "/projects", icon: Folder },
    { label: "Issues", href: "/issues", icon: Bug },
    { label: "Templates", href: "/templates", icon: Layers },
    { label: "Analytics", href: "/analytics", icon: ChartNoAxesColumn },
    { label: "Settings", href: "/settings", icon: Settings },
]

export default function Sidebar() {

    const pathname = usePathname();

    return (
        <aside className="w-56 shrink-0 bg-white border-r border-slate-200 p-4">
            <nav className="flex flex-col gap-1">
                {menuItems.map((item) => {

                    const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

                    return (
                        <Fragment key={item.href}>
                            {item.label === "Settings" && (
                                <hr className="my-2 border-slate-200" />
                            )}

                            <Link
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-2 rounded-md ${isActive ? "bg-indigo-50 text-indigo-600" : "text-slate-600 hover:bg-slate-100"}`}>
                                <item.icon size={18} />
                                {item.label}
                            </Link>
                        </Fragment>
                    )
                })}
            </nav>
        </aside>
    );
}

