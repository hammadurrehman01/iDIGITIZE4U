"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { logout } from "@/services/(auth)/logout";
import { setCustomer } from "@/slices/authSlice";
import { useCookies } from "next-client-cookies";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const CustomerAccountMenu = ({ customer }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const cookies = useCookies();

  const handleLogout = async () => {
    try {
      const response = await logout(customer?.access_token);
      if (response.data.status) {
        toast.success(response.data.message, { removeDelay: 1500 });
        cookies.set("customer_loggedin", false);
        router.push("/login");
        dispatch(setCustomer({ ...customer, access_token: null }));
      } else {
        toast.error("There was an issue submitting your message.");
      }
    } catch (error) {
      console.error(error.message);
      toast.error(error.message);
    }
  };
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="text-[10px] lg:text-[14px]">{customer?.name}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid py-2 px-5">
              <li className="py-1">
                <NavigationMenuLink asChild className="cursor-pointer w-full">
                  <Link href="/user/dashboard">Dashboard</Link>
                </NavigationMenuLink>
              </li>{" "}
              <li className="py-1">
                <NavigationMenuLink asChild className="cursor-pointer w-full">
                  <button onClick={handleLogout}>Logout</button>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default CustomerAccountMenu;
