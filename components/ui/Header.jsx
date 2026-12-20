import Image from "next/image";
import Link from "next/link";
const Header = () => {

  return (
    <header className="bg-white text-slate-900 h-16 border-b border-slate-200">
        <nav className="flex items-center justify-between h-full px-4">
            <Link href="/dashboard" className="text-xl font-bold">
                ShipCheck
            </Link>
            <div className="flex items-center gap-5">
                <Link href="/pricing" className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-md text-sm font-medium">
                    Pro
                </Link>
                <Link href="/settings">
                    <Image width={36} height={36} className="rounded-full" alt="icon" src={"/default_icon.png"} />
                </Link>
            </div>
        </nav>
    </header>
  );
};

export default Header;
