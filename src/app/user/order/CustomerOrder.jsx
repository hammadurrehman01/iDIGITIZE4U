"use client";

import DesignNameSearch from "@/components/common/afterLogin/DesignNameSearch";
import TopHeading from "@/components/common/afterLogin/TopHeading";
import Loader from "@/components/core/Loader";
import CustomDropdown from "@/components/ui/customDropdown";
import { convertToOption, hexToRGBA } from "@/helpers";
import { useDebounce } from "@/hooks/useDebounce";
import {
  cancelQuotation,
  convertToOrder,
} from "@/services/(dashboard)/quotations";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Badge, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Paginations from "./pagination";
import Modal from "@/components/ui/modal";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { removeQuotationId, setQuotationIds } from "@/slices/quotationSlice";
import {
  cancelOrder,
  getOrder,
  getOrderStatus,
} from "@/services/(dashboard)/order";

const CustomerOrder = ({ setIsSidebarOpen }) => {
  const [isModalOpen, setIsModalOpen] = useState(null);
  useBodyScrollLock(isModalOpen);
  const [currentPage, setCurrentPage] = useState(1);
  const customer = useSelector((state) => state.auth.customer);
  const [sorting, setSorting] = useState([{ id: "date", desc: true }]);
  const [statusFilter, setStatusFilter] = useState("");
  const [shQuery, setShQuery] = useState("");
  const [cancelID, setCancelId] = useState(null);

  const quotationIds = useSelector((state) => state?.quotation?.quotationIds);
  const dispatch = useDispatch();

  const [rowSelection, setRowSelection] = useState({});

  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["getOrder", { currentPage, statusFilter, sorting }],
    queryFn: () =>
      getOrder(
        {
          customer_id: customer.id,
          per_page: 8,
          page: currentPage,
          order_status_id: +statusFilter,
          query: shQuery,
          order_by:
            sorting.length == 0 ? null : sorting[0]?.desc ? "desc" : "asc",
          sort_by: sorting[0]?.id,
        },
        customer?.access_token
      ),
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

  const { data: statusData } = useQuery({
    queryKey: ["getOrderStatus"],
    queryFn: () => getOrderStatus(customer?.access_token),
    select: (e) => {
      return e.response;
    },
    suspense: true,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

  const { mutate: cvtOrdMutate } = useMutation({
    mutationKey: ["convertToOrder"],
    mutationFn: convertToOrder,
  });

  const { mutate } = useMutation({
    mutationKey: ["cancelOrder"],
    mutationFn: cancelOrder,
  });

  const cancelOrderFunc = () => {
    mutate(
      { id: cancelID, token: customer?.access_token },
      {
        onSuccess: (e) => {
          setIsModalOpen(null);
          refetch();
        },
        onError: (e) => {
          console.log("e", e);
        },
      }
    );
  };

  const getSelectRow = (getData, ids) => {
    const res = {};
    getData.map((item, i) => {
      if (ids.includes(item.quotation_id)) {
        res[i] = true;
      }
    });
    return res;
  };

  // useEffect(() => {
  //   if (data) {
  //     setRowSelection(getSelectRow(data?.response?.data, quotationIds));
  //   }
  // }, [data, cvtOrderIsOpen]);

  const submitSearch = () => {
    refetch();
    setCurrentPage(1);
  };

  const debouncedSearch = useDebounce(shQuery, 500);

  useEffect(() => {
    refetch();
  }, [debouncedSearch, refetch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  const handleSortToggle = (columnId) => {
    if (data && data?.response?.data?.length === 0) {
      return;
    }
    setSorting((prev) => {
      const current = prev.find((item) => item.id === columnId);

      if (!current) {
        return [{ id: columnId, desc: false }];
      }

      if (!current.desc) {
        return [{ id: columnId, desc: true }];
      }

      return [];
    });
  };

  return (
    <div className="pt-8 w-full mt-4 lg:mt-0 lg:ml-5 lg:pt-4 max-w-full lg:max-w-[70%] mx-auto xl:max-w-full lg:bg-white xl:rounded-2xl lg:mr-5 lg:shadow-custom">
      <div className="px-4 md:px-6 flex flex-col lg:flex-row justify-between ">
        <TopHeading setIsSidebarOpen={setIsSidebarOpen} text="My Orders" />
        <div className="flex justify-end gap-3 w-1/2">
          <div className="flex items-center w-1/2">
            <DesignNameSearch className="" setShQuery={setShQuery} />
          </div>
          <div className="w-1/2">
            <CustomDropdown
              showRemoveicon
              placeholder="Select Status"
              onSelect={setStatusFilter}
              selected={statusFilter}
              options={convertToOption(statusData)}
            />
          </div>
        </div>
      </div>

      <div className="mt-[22px] mx-auto w-full space-y-6 bg-white">
        <div className="w-full mx-auto h-[1px] bg-gray-200" />
        <div className=" px-4 md:px-6 rounded-lg shadow-sm border-0 overflow-scroll lg:overflow-hidden w-full">
          <div className="w-full overflow-x-auto">
            <table className="min-w-[1024px] w-full table-auto text-sm text-gray-700 border-separate border-spacing-y-4">
              <thead>
                <tr className="h-[80px] text-left text-[#6B6B6B] text-sm border border-y">
                  <th
                    onClick={() => handleSortToggle("order_id")}
                    className="px-4 text-center font-medium flex items-center min-h-20 gap-2 justify-center cursor-pointer whitespace-nowrap"
                  >
                    ID
                    <Image
                      className=""
                      height={10}
                      width={12}
                      src={
                        sorting[0]?.id === "order_id" && !sorting[0]?.desc
                          ? "/images/sort-asc.svg"
                          : sorting[0]?.id === "order_id" && sorting[0]?.desc
                          ? "/images/sort-desc.svg"
                          : "/images/no-sort.svg"
                      }
                      alt="chevron down"
                    />
                  </th>
                  <th className="px-4 text-center font-medium">Design Name</th>
                  <th
                    onClick={() => handleSortToggle("date")}
                    className="px-4 text-center font-medium flex items-center min-h-20 gap-4 justify-center cursor-pointer whitespace-nowrap"
                  >
                    Date
                    <Image
                      className=""
                      height={10}
                      width={12}
                      src={
                        sorting[0]?.id === "date" && !sorting[0]?.desc
                          ? "/images/sort-desc.svg"
                          : sorting[0]?.id === "date" && sorting[0]?.desc
                          ? "/images/sort-asc.svg"
                          : "/images/no-sort.svg"
                      }
                      alt="chevron down"
                    />
                  </th>
                  <th className="px-4 text-center font-medium whitespace-nowrap">
                    Order Type
                  </th>
                  <th className="px-4 text-center font-medium whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-4 text-center font-medium whitespace-nowrap">
                    Amount
                  </th>
                  <th className="px-4 text-center font-medium whitespace-nowrap">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {isFetching ? (
                  <tr>
                    <td colSpan={9}>
                      <div className="w-[100%] h-[400px] text-[1.5rem] flex justify-center font-semibold items-center">
                        <Loader />
                      </div>
                    </td>
                  </tr>
                ) : data && data?.response?.data?.length > 0 ? (
                  data?.response?.data.map((order, index) => (
                    <tr
                      key={index}
                      className="shadow-md rounded-2xl border border-1 border-gray-100 whitespace-nowrap"
                    >
                      <td className="px-4 py-6 border-y border-gray-100 flex gap-3 items-center justify-center min-h-[92px] text-[#AFAFAF] rounded-l-2xl whitespace-nowrap">
                        {/* {order.status?.name === "Completed" && (
                          <input
                            className="cursor-pointer"
                            type="checkbox"
                            checked={quotationIds?.includes(order.quotation_id)}
                            onChange={(e) => {
                              if (e?.target?.checked) {
                                dispatch(setQuotationIds(order.quotation_id));
                              } else {
                                dispatch(removeQuotationId(order.quotation_id));
                              }
                            }}
                          />
                        )} */}
                        {order.order_id}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                        {order.design_name}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                        {order.date}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                        {order.order_type}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100 whitespace-nowrap ">
                        <div
                          style={{
                            backgroundColor: hexToRGBA(
                              order.status?.color_code,
                              order.status?.opacity
                            ),
                          }}
                          className={`p-2 rounded-xl`}
                        >
                          {order.status?.name}
                        </div>
                      </td>
                      <td className="text-black px-4 py-6 border-y border-gray-100 font-medium">
                        {!order?.amount ? "-" : `$${order.amount}`}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100 rounded-r-2xl text-[#AFAFAF]">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/user/order/${order?.order_id}`}
                            className="border border-gray-300 p-3 rounded-[10px] text-xs flex items-center text-primary"
                          >
                            View
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9}>
                      <div className="w-[100%] h-[400px] text-[1.5rem] flex justify-center font-semibold items-center">
                        <h3>No Record Found</h3>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-end p-4 mt-3">
            {data && (
              <Paginations
                page={currentPage}
                setPage={setCurrentPage}
                pagination={data?.response.meta.pagination}
              />
            )}
          </div>
        </div>
      </div>
      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(null)}>
          <div className="bg-[#E6F0FC] rounded-[20px] py-10 px-4 flex flex-col justify-center items-center">
            <Image
              src="/images/quote-icon.png"
              height={98}
              width={98}
              alt="quote icon"
            />
            <p className="mt-2 font-medium lg:text-3xl">
              Are you sure you want to cancel this Order ?
            </p>
            <div className="flex items-center justify-center gap-[18px] mt-7 w-full">
              <button
                onClick={() => setIsModalOpen(null)}
                className="py-5 px-6 rounded-full text-white bg-[#0E6ACE] text-base font-bold uppercase w-full max-w-[158px] text-center"
              >
                No
              </button>
              <button
                onClick={cancelOrderFunc}
                className={`py-5 px-6 bg-black text-white rounded-full text-base font-bold uppercase w-full max-w-[158px] text-center`}
              >
                yes
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CustomerOrder;
