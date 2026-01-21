import appRouter from "./router/app.router"
import { RouterProvider } from "react-router"
import { MenuProvider } from "@/context/MenuContext"

function AppMenu() {

  return (
    <MenuProvider>
      <RouterProvider router={appRouter} />
    </MenuProvider>
  )
}

export default AppMenu
