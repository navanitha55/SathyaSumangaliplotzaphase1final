import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LeadGate from "@/components/LeadGate";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <LeadGate>
      <div className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <StickyCTA />
      </div>
    </LeadGate>
  );
};

export default Layout;
