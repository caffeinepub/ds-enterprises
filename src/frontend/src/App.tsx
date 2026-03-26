import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Accessories from "@/pages/Accessories";
import Contact from "@/pages/Contact";
import Home from "@/pages/Home";
import NewPhones from "@/pages/NewPhones";
import SecondHand from "@/pages/SecondHand";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({
  component: () => (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const newPhonesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/new-phones",
  component: NewPhones,
});

const secondHandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/second-hand",
  component: SecondHand,
});

const accessoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/accessories",
  component: Accessories,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  newPhonesRoute,
  secondHandRoute,
  accessoriesRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
