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
  getQuotation,
  getQuotationStatus,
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

const getStatusBadge = (status, color, opacity) => {
  switch (status) {
    case "Cancelled":
      return (
        <div
          style={{ backgroundColor: hexToRGBA(color, opacity) }}
          variant="destructive"
          className={`p-2 rounded-xl`}
        >
          {status}
        </div>
      );
    case "Completed":
      return (
        <div
          style={{ backgroundColor: hexToRGBA(color, opacity) }}
          className={` p-2 rounded-xl`}
        >
          {status}
        </div>
      );
    case "In Progress":
      return (
        <div
          variant="secondary"
          style={{ backgroundColor: hexToRGBA(color, opacity) }}
          className={`p-2 rounded-xl`}
        >
          {status}
        </div>
      );
    case "Estimation Provided":
      return (
        <div
          style={{ backgroundColor: hexToRGBA(color, opacity) }}
          className={`p-2 rounded-xl`}
        >
          {status}
        </div>
      );
    case "Converted to Order":
      return (
        <div
          style={{ backgroundColor: hexToRGBA(color, opacity) }}
          className={`p-2 rounded-xl`}
        >
          {status}
        </div>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

const CustomerQuote = ({ setIsSidebarOpen }) => {
  const [isModalOpen, setIsModalOpen] = useState({
    cancelQuotation: null,
    convertToOrder: null,
  });
  useBodyScrollLock(
    isModalOpen?.convertToOrder || isModalOpen?.cancelQuotation
  );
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
    queryKey: ["getQuotation", { currentPage, statusFilter, sorting }],
    queryFn: () =>
      getQuotation(
        {
          customer_id: customer.id,
          per_page: 8,
          page: currentPage,
          quotation_status_id: +statusFilter,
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
    queryKey: ["getQuotationStatus"],
    queryFn: () => getQuotationStatus(customer?.access_token),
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
    mutationKey: ["cancelQuotation"],
    mutationFn: cancelQuotation,
  });

  const cancelQuotationFunc = () => {
    mutate(
      { id: cancelID, token: customer?.access_token },
      {
        onSuccess: (e) => {
          setIsModalOpen((prev) => ({
            ...prev,
            cancelQuotation: null,
          }));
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

  const cvtOrderFnCall = () => {
    cvtOrdMutate(
      { data: quotationIds, token: customer?.access_token },
      {
        onSuccess: (e) => {
          setIsModalOpen((prev) => ({
            ...prev,
            convertToOrder: null,
          }));
          dispatch(setQuotationIds([]));
          window.location.href = "/user/cart";
        },
        onError: (e) => {
          console.log("e", e);
        },
      }
    );
  };

  return (
    <div className="pt-8 w-full mt-4 lg:mt-0 lg:ml-5 lg:pt-4 max-w-full lg:max-w-[70%] mx-auto xl:max-w-full lg:bg-white xl:rounded-2xl lg:mr-5 lg:shadow-custom">
      <div className="px-4 md:px-6 flex flex-col lg:flex-row justify-between ">
        <TopHeading setIsSidebarOpen={setIsSidebarOpen} text="My Quotations" />
        <div className="grid xl:grid-cols-3 gap-3">
          <div className="flex items-center w-full">
            <DesignNameSearch className="" setShQuery={setShQuery} />
          </div>
          <CustomDropdown
            showRemoveicon
            placeholder="Select Status"
            onSelect={setStatusFilter}
            selected={statusFilter}
            options={convertToOption(statusData)}
          />
          <button
            onClick={() => {
              setIsModalOpen((prev) => ({
                ...prev,
                convertToOrder: true,
              }));
            }}
            disabled={quotationIds?.length < 1}
            className={`flex items-center justify-center gap-[9px] bg-primary py-[14px] rounded-[10px] px-6 w-full ${
              quotationIds?.length < 1 ? "opacity-50" : "opacity-100"
            }`}
          >
            <Image
              src="/user-dashboard/revision.svg"
              alt="icon"
              height={20}
              width={20}
            />
            <span className="text-[15px] font-semibold text-white">
              {`Convert Quotes Into Order ${
                quotationIds?.length > 0 ? `(${quotationIds?.length})` : ``
              }`}
            </span>
          </button>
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
                    onClick={() => handleSortToggle("id")}
                    className="px-4 text-center font-medium flex items-center min-h-20 gap-2 justify-center cursor-pointer whitespace-nowrap"
                  >
                    ID
                    <Image
                      className=""
                      height={10}
                      width={12}
                      src={
                        sorting[0]?.id === "id" && !sorting[0]?.desc
                          ? "/images/sort-asc.svg"
                          : sorting[0]?.id === "id" && sorting[0]?.desc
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
                    Stitches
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
                      <td className="px-4 py-6 border-y border-gray-100 flex gap-3 items-center min-h-[92px] justify-center text-[#AFAFAF] rounded-l-2xl whitespace-nowrap">
                        {order.status?.name === "Completed" && (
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
                        )}
                        {order.quotation_id}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                        {order.design_name}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                        {order.date}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100  text-[#AFAFAF] whitespace-nowrap">
                        {order.quotation_type}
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
                        {!order?.stiches ? "-" : order.stiches}
                      </td>
                      <td className="text-black px-4 py-6 border-y border-gray-100 font-medium">
                        {!order?.amount ? "-" : `$${order.amount}`}
                      </td>
                      <td className="px-4 py-6 border-y border-gray-100 rounded-r-2xl text-[#AFAFAF]">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/user/quote/${order?.quotation_id}`}
                            className="border border-gray-300 p-3 rounded-[10px] text-xs flex items-center text-primary"
                          >
                            View
                          </Link>
                          {order?.status?.name === "In Progress" && (
                            <button
                              onClick={() => {
                                setCancelId(order?.quotation_id);
                                setIsModalOpen((prev) => ({
                                  ...prev,
                                  cancelQuotation: true,
                                }));
                              }}
                              className="border border-gray-300 p-3 rounded-[10px] text-xs flex items-center text-primary gap-1"
                            >
                              <X height={14} width={14} /> Cancel
                            </button>
                          )}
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
      {isModalOpen?.cancelQuotation && (
        <Modal
          isOpen={isModalOpen.cancelQuotation}
          onClose={() =>
            setIsModalOpen((prev) => ({
              ...prev,
              cancelQuotation: null,
            }))
          }
        >
          <div className="bg-[#E6F0FC] rounded-[20px] py-10 px-4 flex flex-col justify-center items-center">
            <Image
              src="/images/quote-icon.png"
              height={98}
              width={98}
              alt="quote icon"
            />
            <p className="mt-2 font-medium lg:text-3xl">
              Are you sure you want to cancel this quotation ?
            </p>
            <div className="flex items-center justify-center gap-[18px] mt-7 w-full">
              <button
                onClick={() =>
                  setIsModalOpen((prev) => ({
                    ...prev,
                    cancelQuotation: null,
                  }))
                }
                className="py-5 px-6 rounded-full text-white bg-[#0E6ACE] text-base font-bold uppercase w-full max-w-[158px] text-center"
              >
                No
              </button>
              <button
                onClick={cancelQuotationFunc}
                className={`py-5 px-6 bg-black text-white rounded-full text-base font-bold uppercase w-full max-w-[158px] text-center`}
              >
                yes
              </button>
            </div>
          </div>
        </Modal>
      )}
      {isModalOpen?.convertToOrder && (
        <Modal
          isOpen={isModalOpen.convertToOrder}
          onClose={() =>
            setIsModalOpen((prev) => ({
              ...prev,
              convertToOrder: null,
            }))
          }
        >
          <div className="bg-[#E6F0FC] rounded-[20px] py-10 px-4 flex flex-col justify-center items-center">
            <Image
              src="/images/quote-icon.png"
              height={98}
              width={98}
              alt="quote icon"
            />
            <p className="mt-2 font-medium lg:text-3xl">
              {`Are you sure you want to covert ${
                quotationIds?.length > 1 ? "these quotations" : "this quotation"
              }  into order ?`}
            </p>
            <div className="flex items-center justify-center gap-[18px] mt-7 w-full">
              <button
                onClick={() =>
                  setIsModalOpen((prev) => ({
                    ...prev,
                    convertToOrder: null,
                  }))
                }
                className="py-5 px-6 rounded-full text-white bg-[#0E6ACE] text-base font-bold uppercase w-full max-w-[158px] text-center"
              >
                No
              </button>
              <button
                onClick={cvtOrderFnCall}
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

export default CustomerQuote;
