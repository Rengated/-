import { Outlet } from "react-router-dom";

export const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen px-10 py-5 max-w-[1440px] mx-auto">
            <Outlet />
        </div>
    );
}