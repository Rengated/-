import { DeteiledStudy } from "@/pages/detailedStudy";
import { SearchPage } from "@/pages/search";
import { MainLayout } from "@/shared/layouts/MainLayout/MainLayout";
import { createBrowserRouter } from "react-router-dom";

export enum Routes {
    SEARCH = "/",
    STUDY = '/study'
}

export const router = createBrowserRouter([
    {
        path: '',
        Component: MainLayout,
        children: [
            {
                path: Routes.SEARCH,
                Component: SearchPage

            },



        ]
    },
    {
        path: `${Routes.STUDY}/:id`,
        Component: DeteiledStudy
    }

])