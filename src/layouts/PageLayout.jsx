import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function PageLayout({ title, children }) {
    return (
        <div className="flex min-h-screen bg-slate-950 text-white">

            <Sidebar />

            <div className="flex-1 p-6 overflow-auto">

                <Header />

                <div className="mb-6">
                    <h1 className="text-3xl font-bold">
                        {title}
                    </h1>
                </div>

                {children}

            </div>

        </div>
    );
}

export default PageLayout;