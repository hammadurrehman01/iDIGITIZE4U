"use client";

import { cards } from "@/app/user/cart/data";
import { removeCartItem } from "@/services/(dashboard)/cart";
import { setTotalCart } from "@/slices/cartSlice";
import { useMutation } from "@tanstack/react-query";
import { Loader, LoaderCircle, SquarePen, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const CartItems = ({
  className,
  cartItems,
  setReloadData,
  showActionButton = true,
}) => {
  const [removeLoading, setRemoveLoading] = useState({
    id: "",
    loading: false,
  });
  const dispatch = useDispatch();
  const customer = useSelector((state) => state?.auth?.customer);
  const { mutate: removeMutate } = useMutation({
    mutationKey: ["removeCartItem"],
    mutationFn: removeCartItem,
  });

  const handleRemoveItem = (id) => {
    setRemoveLoading({ id: id, loading: true });
    removeMutate(
      { id: id, token: customer?.access_token },
      {
        onSuccess: (e) => {
          setReloadData(true);
          setRemoveLoading({ id: "", loading: false });
          dispatch(setTotalCart(e.response.total_cart_items));
        },
        onError: () => {
          setReloadData(false);
          setRemoveLoading({ id: "", loading: false });
        },
      }
    );
  };

  const typeIndex = (type) => {
    switch (type) {
      case "Embroidery Digitizing":
        return 0;
      case "Vector Tracing":
        return 1;
      case "Logo Designing":
        return 2;
      case "Patches":
        return 3;
      default:
        break;
    }
  };

  return (
    <div
      className={` w-full overflow-y-auto ${
        className ? "xl:w-[70%]" : "lg:w-[70%]"
      }`}
    >
      <div className="space-y-[20px] max-h-[820px] p-4">
        {cartItems?.map((card, index) => (
          <div
            key={card?.id}
            className="bg-white pl-[25px] pr-[21px] pt-[35px] pb-[36px] rounded-xl shadow-[0px_2px_5px_rgba(0,0,0,0.15)] flex items-center gap-[6px]"
          >
            <div className="border-2 border-primary rounded-lg p-2">
              <Image
                src={card?.file ?? "/file.svg"}
                alt="card-image"
                height={73}
                width={85}
              />
            </div>
            <div className="sm:flex-1 self-start ml-2">
              <p className="text-left text-[12px] lg:text-[18px] font-semibold ">
                {card?.design_name}
              </p>
              <div className="flex flex-col lg:flex-row items-start lg:items-start ">
                <p className="text-[8px] lg:text-[14px]">
                  {card?.order_type?.name}
                </p>
                <div className="flex items-center gap-1 lg:gap-[3px] lg:ml-1">
                  <div className="w-1 h-1 rounded-full bg-primary" />
                  <p className="text-[10px] xl:text-[14px] text-primary whitespace-nowrap">
                    {card?.additional_details}
                  </p>
                </div>
              </div>
              <p className="gap-5 text-left mt-5">${card?.amount}</p>
            </div>
            {showActionButton && (
              <div className="flex flex-col items-center gap-2.5 mt-4 lg:mt-0">
                {removeLoading.id == card?.order_id && removeLoading.loading ? (
                  <button className="border border-1 border-red-500 bg-red-100 cursor-pointer rounded-lg p-1 lg:p-[9px] transition-all duration-200 group">
                    <LoaderCircle
                      color="red"
                      className="animate-spin w-4 h-4"
                    />
                  </button>
                ) : (
                  <div
                    onClick={() => handleRemoveItem(card?.order_id)}
                    className="border border-1 border-red-500 bg-red-100 cursor-pointer rounded-lg p-1 lg:p-[9px] transition-all duration-200 group"
                  >
                    <Trash2 className="text-red-500 w-4 h-4" />
                  </div>
                )}
                <Link
                  href={`/user/order/edit/${card?.order_id}?tab=${typeIndex(
                    card?.order_type?.name
                  )}`}
                  className="border border-1 border-black cursor-pointer rounded-lg p-1 lg:p-[9px] transition-all duration-200 group"
                >
                  <SquarePen className="text-black  w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartItems;
