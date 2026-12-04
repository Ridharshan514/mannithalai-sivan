import Navigation from './Navigation';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';

interface LayoutProps {
    children: React.ReactNode;
    hideFooter?: boolean;
}

const Layout = ({ children, hideFooter = false }: LayoutProps) => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1 pb-16 md:pb-0">
                {children}
            </main>
            {!hideFooter && <Footer />}
            <MobileBottomNav />
        </div>
    );
};

export default Layout;
