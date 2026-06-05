import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import PageTransition from "../components/PageTransition";
import DigitalTwinView from "../components/DigitalTwinView";

function DigitalTwinPage() {
    return (
        <PageTransition>
            <div
                className="flex min-h-screen transition-all duration-300"
                style={{
                    background: "var(--bg-primary)",
                    color: "var(--text-primary)",
                }}
            >
                <Sidebar />
                <div className="flex-1 p-6 overflow-auto">
                    <Header />
                    <DigitalTwinView />
                </div>
            </div>
        </PageTransition>
    );
}

export default DigitalTwinPage;