"use client";

import CustomerAccountMenu from "@/components/CustomerAccountMenu";
import { getCustomerStatus } from "@/services/customer-status";
import { getEmailVerifyStatus } from "@/services/(auth)/email-verify-status";
import { setCustomer } from "@/slices/authSlice";
import { useCookies } from "next-client-cookies";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCartItems } from "@/services/(dashboard)/cart";
import { setTotalCart } from "@/slices/cartSlice";

function Topbar() {
  const dispatch = useDispatch();
  const cookies = useCookies();
  const customer = useSelector((state) => state.auth.customer);
  const totalCart = useSelector((state) => state.cart.totalCart);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [customerStatus, emailVerifyStatus, cartCount] =
          await Promise.all([
            getCustomerStatus(customer?.access_token),
            getEmailVerifyStatus(customer?.access_token),
            getCartItems(customer?.access_token),
          ]);
        setBalance(customerStatus.data.response.wallet_balance);
        if (!customerStatus.data.response.status) {
          cookies.set("customer_loggedin", false);
        } else {
          cookies.set("customer_loggedin", true);
        }
        if (!emailVerifyStatus.data.response.email_verified_status) {
          cookies.set("email_verification_status", false);
        } else {
          cookies.set("email_verification_status", true);
        }
        if (cartCount?.status) {
          dispatch(setTotalCart(cartCount?.response?.total_cart_items));
        }
        dispatch(
          setCustomer({
            ...customer,
            wallet_balance: customerStatus.data.response.wallet_balance,
            email_verified_status:
              emailVerifyStatus.data.response.email_verified_status,
          })
        );
      } catch (error) {
        console.log(error.message);
      }
    };
    if (customer?.access_token) {
      fetchData();
    }
  }, []);

  return (
    <>
      <div className="bg-[#020202] max-lg:w-[100%] max-lg:rounded-none py-1 lg:py-[10px] max-lg:pl-[12px] pl-[30px] relative z-20">
        <div className="flex justify-between items-center max-lg:pr-[12px] pr-[30px]">
          <div className="flex items-center gap-6">
            <a
              href="mailto:order@idigitize4u.com"
              className="inline-flex justify-start items-center"
            >
              <div className="hidden lg:flex items-center justify-center gap-2">
                <div className="bg-white rounded-full p-2">
                  <Image
                    alt="email"
                    title="email"
                    src="/message.svg"
                    width={13}
                    height={10}
                    className="w-[17px] h-[17px]"
                  />
                </div>
                <span className="text-[14px] font-medium text-[#fff] ml-[4px]">
                  order@idigitize4u.com
                </span>
              </div>
            </a>
            <a
              href="mailto:order@idigitize4u.com"
              className="inline-flex justify-start items-center"
            >
              <div className=" text-[10px] flex items-center justify-center gap-[3px] lg:hidden">
                <Image
                  alt="email"
                  title="email"
                  src="/mobile-email-icon.svg"
                  width={13}
                  height={10}
                />
                <span className="font-medium text-[#fff]">
                  order@idigitize4u.com
                </span>
              </div>
            </a>
            <a href="#" className="inline-flex justify-start items-center">
              <div className="hidden lg:flex items-center justify-center gap-2  ">
                <div className="bg-white rounded-full p-2 hidden lg:block">
                  <Image
                    alt="phone"
                    title="phone"
                    src="/call.svg"
                    width={13}
                    height={10}
                    className="w-[17px] h-[17px]"
                  />
                </div>
                <span className="text-[14px] font-medium text-[#fff] ml-[4px]">
                  855-344-4872
                </span>
              </div>
            </a>
          </div>
          {!customer?.access_token ? (
            <div className="flex justify-end items-center lg:gap-[20px] gap-[3px]">
              <Link
                href="/login"
                className="inline-flex  items-center hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
              >
                <div className="flex items-center gap-2">
                  <div className="bg-white p-2 rounded-full hidden lg:block">
                    <Image
                      alt="Login"
                      title="Login"
                      src="/login.svg"
                      width={16}
                      height={16}
                    />
                  </div>
                  <span className="text-[14px] font-medium text-[#fff] ml-[4px]">
                    Login
                  </span>
                </div>
              </Link>
              <span className="text-white lg:hidden">|</span>
              <Link
                href="/register"
                className="inline-flex justify-start items-center hover:shadow-xl hover:scale-[1.1] transition duration-200 ease-out"
              >
                <div className="flex items-center gap-2">
                  <div className="bg-white p-2 rounded-full hidden lg:block">
                    <Image
                      alt="Register"
                      title="Register"
                      src="/register.svg"
                      width={19}
                      height={11}
                      className="w-4 h-4"
                    />
                  </div>
                  <span className="text-[14px] font-medium text-[#fff] ml-[4px]">
                    Register
                  </span>
                </div>
              </Link>
            </div>
          ) : (
            <div className="flex gap-6">
              <div className="hidden lg:flex items-center text-white font-semibold gap-3 ">
                <div className="bg-primary p-2 rounded-full">
                  <Image
                    alt="Money Bag"
                    src="/moneybag.svg"
                    width={13}
                    height={13}
                  />
                </div>
                <span>Your Credit ${balance}</span>
              </div>
              <div className="flex items-center text-white font-semibold gap-2 lg:gap-8">
                <Link
                  href="/user/cart"
                  className="bg-primary rounded-full p-1 lg:p-2 cursor-pointer relative"
                >
                  <Image
                    alt="Cart"
                    src="/cart.svg"
                    width={12}
                    height={12}
                    className="lg:w-[18px] lg:h-[18px]"
                  />
                  {totalCart > 0 ? (
                    <span className="text-xs bg-white text-primary w-4 h-4 flex justify-center items-center  font-bold absolute -top-[4px] -right-[4px] leading-none font-montserrat px-[3px] pt-[2px] pb-[4px] rounded-full shadow-lg">
                      {totalCart}
                    </span>
                  ) : (
                    <></>
                  )}
                </Link>
                <div className="flex items-center gap-3">
                  <div className="bg-white p-1 lg:p-2 rounded-full ">
                    <Image
                      alt="User"
                      src="/register.svg"
                      width={10}
                      height={10}
                      className="lg:w-[18px] lg:h-[18px]"
                    />
                  </div>
                  <CustomerAccountMenu customer={customer} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Topbar;
