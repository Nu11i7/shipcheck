

export default function Footer() {
    return (
        <footer className="flex items-center justify-between bg-white border-t border-slate-200 px-6 py-3 text-sm text-slate-500">
            <p>&copy; 2026 ShipCheck</p>

            <div className="flex gap-4">
                <a href="/terms">利用規約</a>
                <a href="/privacy">プライバシーポリシー</a>
            </div>
        </footer>
    );
}
