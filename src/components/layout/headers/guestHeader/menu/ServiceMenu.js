import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Link from "next/link";

export default function ServiceMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="lg:text-base text-[20px] font-normal">
            Services
          </NavigationMenuTrigger>
          <NavigationMenuContent className="">
            <ul className="grid p-4 w-[290px] !bg-none overflow-hidden">
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/logo-digitizing"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    Logo Digitizing
                  </Link>
                </NavigationMenuLink>
              </li>{" "}
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/cap-digitizing"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    Cap Digitizing
                  </Link>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/embroidery-digitizing"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    Embroidery Digitizing
                  </Link>
                </NavigationMenuLink>
              </li>{" "}
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/vector-tracing"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    Vector Tracing
                  </Link>
                </NavigationMenuLink>
              </li>{" "}
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/applique-digitizing"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    Applique Digitizing
                  </Link>
                </NavigationMenuLink>
              </li>{" "}
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/chenille-embroidery-digitizing"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    Chenille Embroidery Digitizing
                  </Link>
                </NavigationMenuLink>
              </li>{" "}
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/tshirt-digitizing-service"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    T-shirt Digitizing Service
                  </Link>
                </NavigationMenuLink>
              </li>{" "}
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/embroidery-patches"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    Embroidery Patches
                  </Link>
                </NavigationMenuLink>
              </li>{" "}
              <li>
                <NavigationMenuLink asChild>
                  <Link
                    href="/3d-puff-embroidery"
                    className="font-medium block p-2 hover:bg-gray-100"
                  >
                    3d Puff Embroidery
                  </Link>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
