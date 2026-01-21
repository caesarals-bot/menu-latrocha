import Admin from "@/pages/Admin";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound(1)";
import AppLayout from "@/layouts/AppLayout";
import { createBrowserRouter } from "react-router";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Index />,
      },
      {
        path: "admin",
        element: <Admin />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default appRouter;
